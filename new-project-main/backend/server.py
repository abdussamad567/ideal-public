from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

import os
import logging
from datetime import datetime, timezone, timedelta
from typing import Optional, Annotated, Any

import bcrypt
import jwt
from bson import ObjectId
from fastapi import APIRouter, Depends, FastAPI, HTTPException, Request
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, BeforeValidator, ConfigDict, EmailStr, Field
from starlette.middleware.cors import CORSMiddleware


# ============================================================================
# DB
# ============================================================================
MONGO_ENABLED = False

if MONGO_ENABLED:
    mongo_url = os.environ.get("MONGO_URL")
    client = AsyncIOMotorClient(mongo_url)
    db = client["testdb"]
else:
    client = None
    db = None


# ============================================================================
# Mongo helpers (PyObjectId pattern)
# ============================================================================
def _coerce_object_id(v: Any) -> str:
    if isinstance(v, ObjectId):
        return str(v)
    return str(v)


PyObjectId = Annotated[str, BeforeValidator(_coerce_object_id)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True, arbitrary_types_allowed=True)

    id: Optional[PyObjectId] = Field(default=None, alias="_id")

    def to_mongo(self) -> dict:
        d = self.model_dump(by_alias=True, exclude_none=True)
        d.pop("_id", None)
        return d

    @classmethod
    def from_mongo(cls, doc: dict):
        if not doc:
            return None
        doc = {**doc}
        if "_id" in doc:
            doc["_id"] = str(doc["_id"])
        return cls(**doc)


# ============================================================================
# Models
# ============================================================================
class UserOut(BaseDocument):
    email: EmailStr
    name: str
    role: str  # student | teacher | admin
    avatar: Optional[str] = None
    # role-specific info (school portal)
    klass: Optional[str] = Field(default=None, alias="class")
    roll_no: Optional[str] = None
    dept: Optional[str] = None
    subject: Optional[str] = None
    designation: Optional[str] = None
    created_at: Optional[str] = None


class LoginIn(BaseModel):
    email: EmailStr
    password: str


# ============================================================================
# Password / JWT helpers
# ============================================================================
JWT_ALGORITHM = "HS256"
ACCESS_TTL_MIN = 60 * 24  # 24h to keep portal usage smooth
REFRESH_TTL_DAYS = 7


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))
    except Exception:
        return False


def _secret() -> str:
    return os.environ["JWT_SECRET"]


def create_access_token(user_id: str, email: str, role: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "role": role,
        "type": "access",
        "exp": datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TTL_MIN),
    }
    return jwt.encode(payload, _secret(), algorithm=JWT_ALGORITHM)


def create_refresh_token(user_id: str) -> str:
    payload = {
        "sub": user_id,
        "type": "refresh",
        "exp": datetime.now(timezone.utc) + timedelta(days=REFRESH_TTL_DAYS),
    }
    return jwt.encode(payload, _secret(), algorithm=JWT_ALGORITHM)


async def get_current_user(request: Request) -> dict:
    token = None
    auth_header = request.headers.get("Authorization", "")
    if auth_header.startswith("Bearer "):
        token = auth_header[7:]
    if not token:
        # Fallback: cookie (works for same-origin only)
        token = request.cookies.get("access_token")
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, _secret(), algorithms=[JWT_ALGORITHM])
        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        user["_id"] = str(user["_id"])
        user.pop("password_hash", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


def require_role(*roles):
    async def dep(user: dict = Depends(get_current_user)):
        if user["role"] not in roles:
            raise HTTPException(status_code=403, detail="Forbidden")
        return user
    return dep


# ============================================================================
# App + Router
# ============================================================================
app = FastAPI(title="IPHS Smart Campus API")
api = APIRouter(prefix="/api")


@api.get("/")
async def root():
    return {"app": "IPHS Smart Campus", "status": "ok"}


@api.get("/health")
async def health():
    return {"ok": True, "time": datetime.now(timezone.utc).isoformat()}


# ----- Auth -----
auth = APIRouter(prefix="/auth", tags=["auth"])


def _identifier(request: Request, email: str) -> str:
    # Use email only — behind k8s ingress/Cloudflare, request.client.host
    # varies across pods so per-IP keys are not deterministic.
    return email.lower()


async def _is_locked(ident: str) -> bool:
    rec = await db.login_attempts.find_one({"identifier": ident})
    if not rec:
        return False
    locked_until = rec.get("locked_until")
    if rec.get("count", 0) >= 5 and locked_until:
        if locked_until > datetime.now(timezone.utc).isoformat():
            return True
        # Window expired — clear the record so the next failure starts fresh
        await db.login_attempts.delete_one({"identifier": ident})
    return False


async def _bump_failed(ident: str) -> None:
    now = datetime.now(timezone.utc)
    rec = await db.login_attempts.find_one({"identifier": ident})
    count = (rec.get("count", 0) if rec else 0) + 1
    locked_until = (now + timedelta(minutes=15)).isoformat() if count >= 5 else None
    await db.login_attempts.update_one(
        {"identifier": ident},
        {"$set": {"identifier": ident, "count": count, "locked_until": locked_until}},
        upsert=True,
    )


async def _clear_failed(ident: str) -> None:
    await db.login_attempts.delete_one({"identifier": ident})


@auth.post("/login")
async def login(payload: LoginIn, request: Request):
    email = payload.email.lower().strip()
    ident = _identifier(request, email)
    if await _is_locked(ident):
        raise HTTPException(status_code=429, detail="Too many failed attempts. Try again in 15 minutes.")

    user = await db.users.find_one({"email": email})
    if not user or not verify_password(payload.password, user["password_hash"]):
        await _bump_failed(ident)
        raise HTTPException(status_code=401, detail="Invalid email or password.")

    await _clear_failed(ident)

    uid = str(user["_id"])
    access = create_access_token(uid, email, user["role"])
    refresh = create_refresh_token(uid)

    user["_id"] = uid
    user.pop("password_hash", None)
    return {"user": user, "access_token": access, "refresh_token": refresh, "token_type": "bearer"}


@auth.post("/logout")
async def logout(_: dict = Depends(get_current_user)):
    return {"ok": True}


@auth.get("/me")
async def me(user: dict = Depends(get_current_user)):
    return user


@auth.post("/refresh")
async def refresh(payload: dict):
    token = payload.get("refresh_token")
    if not token:
        raise HTTPException(status_code=401, detail="No refresh token")
    try:
        decoded = jwt.decode(token, _secret(), algorithms=[JWT_ALGORITHM])
        if decoded.get("type") != "refresh":
            raise HTTPException(status_code=401, detail="Invalid token type")
        user = await db.users.find_one({"_id": ObjectId(decoded["sub"])})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        access = create_access_token(str(user["_id"]), user["email"], user["role"])
        return {"access_token": access}
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


# ----- Public website inbound (admissions + contact) -----
class AdmissionIn(BaseModel):
    name: str
    parent: str
    phone: str
    grade: str
    message: Optional[str] = ""


class ContactIn(BaseModel):
    name: str
    email: EmailStr
    phone: str
    subject: str
    message: str


@api.post("/public/admissions")
async def admission_enquiry(payload: AdmissionIn):
    doc = {
        **payload.model_dump(),
        "created_at": datetime.now(timezone.utc).isoformat(),
        "status": "new",
    }
    res = await db.admissions.insert_one(doc)
    return {"ok": True, "id": str(res.inserted_id)}


@api.post("/public/contact")
async def contact_msg(payload: ContactIn):
    doc = {
        **payload.model_dump(),
        "created_at": datetime.now(timezone.utc).isoformat(),
        "status": "new",
    }
    res = await db.contact_messages.insert_one(doc)
    return {"ok": True, "id": str(res.inserted_id)}


# ----- Portal data (mock-ish but persisted; only for the authenticated user) -----
@api.get("/portal/announcements")
async def announcements(_: dict = Depends(get_current_user)):
    return await db.announcements.find({}, {"_id": 0}).sort("created_at", -1).to_list(20)


@api.get("/portal/stats")
async def portal_stats(user: dict = Depends(get_current_user)):
    if user["role"] == "admin":
        return {
            "students": await db.users.count_documents({"role": "student"}) or 1527,
            "teachers": await db.users.count_documents({"role": "teacher"}) or 82,
            "admissions_open": await db.admissions.count_documents({"status": "new"}),
            "messages": await db.contact_messages.count_documents({"status": "new"}),
        }
    return {"ok": True}


# Wire up routers
api.include_router(auth)
app.include_router(api)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in os.environ.get("CORS_ORIGINS", "*").split(",") if o.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["x-access-token"],
)

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("iphs")


# ============================================================================
# Startup: indexes + seed demo users
# ============================================================================
DEMO_USERS = [
    {
        "env_email": "ADMIN_EMAIL", "env_pwd": "ADMIN_PASSWORD",
        "email_default": "admin@iphs.edu", "password_default": "admin123",
        "name": "Dr. K. Singh", "role": "admin", "avatar": "KS",
        "designation": "Principal",
    },
    {
        "env_email": "TEACHER_EMAIL", "env_pwd": "TEACHER_PASSWORD",
        "email_default": "teacher@iphs.edu", "password_default": "teacher123",
        "name": "Ms. R. Verma", "role": "teacher", "avatar": "RV",
        "dept": "Languages", "subject": "English",
    },
    {
        "env_email": "STUDENT_EMAIL", "env_pwd": "STUDENT_PASSWORD",
        "email_default": "student@iphs.edu", "password_default": "student123",
        "name": "Aarav Sharma", "role": "student", "avatar": "AS",
        "class": "Class 7 — A", "roll_no": "IPHS-2025-074",
    },
]


@app.on_event("startup")
async def on_startup():

    if not MONGO_ENABLED:
        log.info("MongoDB disabled - demo mode enabled")
        return

    await db.users.create_index("email", unique=True)
    await db.login_attempts.create_index("identifier")
    await db.admissions.create_index("created_at")
    await db.contact_messages.create_index("created_at")

    seeded = []
    for spec in DEMO_USERS:
        email = os.environ.get(spec["env_email"], spec["email_default"]).lower()
        password = os.environ.get(spec["env_pwd"], spec["password_default"])
        existing = await db.users.find_one({"email": email})

        doc = {
            "email": email,
            "password_hash": hash_password(password),
            "name": spec["name"],
            "role": spec["role"],
            "avatar": spec["avatar"],
            "created_at": datetime.now(timezone.utc).isoformat(),
        }

        for k in ("designation", "dept", "subject", "class", "roll_no"):
            if k in spec:
                doc[k] = spec[k]

        if not existing:
            await db.users.insert_one(doc)
            seeded.append(email)
        else:
            await db.users.update_one(
                {"_id": existing["_id"]},
                {"$set": {**{k: v for k, v in doc.items() if k != "email"}}},
            )

    if await db.announcements.count_documents({}) == 0:
        await db.announcements.insert_many([
            {
                "title": "Annual Sports Day registrations open",
                "category": "Events",
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "title": "Mid-term exam schedule released",
                "category": "Academic",
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "title": "Winter holidays extended by 2 days",
                "category": "Notice",
                "created_at": datetime.now(timezone.utc).isoformat()
            },
        ])

    log.info("Seeded demo users: %s", seeded or "(already present)")
    await db.users.create_index("email", unique=True)
    await db.login_attempts.create_index("identifier")
    await db.admissions.create_index("created_at")
    await db.contact_messages.create_index("created_at")

    seeded = []
    for spec in DEMO_USERS:
        email = os.environ.get(spec["env_email"], spec["email_default"]).lower()
        password = os.environ.get(spec["env_pwd"], spec["password_default"])
        existing = await db.users.find_one({"email": email})

        doc = {
            "email": email,
            "password_hash": hash_password(password),
            "name": spec["name"],
            "role": spec["role"],
            "avatar": spec["avatar"],
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        for k in ("designation", "dept", "subject", "class", "roll_no"):
            if k in spec:
                doc[k] = spec[k]

        if not existing:
            await db.users.insert_one(doc)
            seeded.append(email)
        else:
            # Keep password in sync with env (idempotent re-seed) without touching id
            await db.users.update_one(
                {"_id": existing["_id"]},
                {"$set": {**{k: v for k, v in doc.items() if k != "email"}}},
            )

    # Seed a few announcements once
    if await db.announcements.count_documents({}) == 0:
        await db.announcements.insert_many([
            {"title": "Annual Sports Day registrations open", "category": "Events",
             "created_at": datetime.now(timezone.utc).isoformat()},
            {"title": "Mid-term exam schedule released", "category": "Academic",
             "created_at": datetime.now(timezone.utc).isoformat()},
            {"title": "Winter holidays extended by 2 days", "category": "Notice",
             "created_at": datetime.now(timezone.utc).isoformat()},
        ])

    log.info("Seeded demo users: %s", seeded or "(already present)")


@app.on_event("shutdown")
async def on_shutdown():
    if client:
        client.close()
    client.close()
