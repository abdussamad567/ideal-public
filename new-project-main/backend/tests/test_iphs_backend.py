"""
IPHS Smart Campus Backend Test Suite
Covers: auth (login, me, logout, brute-force), public forms (admissions, contact),
portal data (announcements).
"""
import os
import time
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
    # fallback to reading frontend/.env directly so the tests can be run standalone
    from pathlib import Path
    env_path = Path("/app/frontend/.env")
    if env_path.exists():
        for line in env_path.read_text().splitlines():
            if line.startswith("REACT_APP_BACKEND_URL"):
                BASE_URL = line.split("=", 1)[1].strip().strip('"')
                break
assert BASE_URL, "REACT_APP_BACKEND_URL must be set"
BASE_URL = BASE_URL.rstrip("/")
API = f"{BASE_URL}/api"

STUDENT = ("student@iphs.edu", "student123")
TEACHER = ("teacher@iphs.edu", "teacher123")
ADMIN = ("admin@iphs.edu", "admin123")


# ---------------------------------------------------------------------------
# Fixtures
# ---------------------------------------------------------------------------
@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


def _login(s, email, password):
    return s.post(f"{API}/auth/login", json={"email": email, "password": password}, timeout=15)


@pytest.fixture(scope="session")
def student_token(session):
    r = _login(session, *STUDENT)
    assert r.status_code == 200, f"student login failed: {r.status_code} {r.text}"
    return r.json()["access_token"]


@pytest.fixture(scope="session")
def teacher_token(session):
    r = _login(session, *TEACHER)
    assert r.status_code == 200, f"teacher login failed: {r.status_code} {r.text}"
    return r.json()["access_token"]


@pytest.fixture(scope="session")
def admin_token(session):
    r = _login(session, *ADMIN)
    assert r.status_code == 200, f"admin login failed: {r.status_code} {r.text}"
    return r.json()["access_token"]


# ---------------------------------------------------------------------------
# Health
# ---------------------------------------------------------------------------
class TestHealth:
    def test_root(self, session):
        r = session.get(f"{API}/", timeout=10)
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"

    def test_health(self, session):
        r = session.get(f"{API}/health", timeout=10)
        assert r.status_code == 200
        assert r.json().get("ok") is True


# ---------------------------------------------------------------------------
# Auth - login
# ---------------------------------------------------------------------------
class TestLogin:
    def test_student_login(self, session):
        r = _login(session, *STUDENT)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "access_token" in data and isinstance(data["access_token"], str) and data["access_token"]
        assert "refresh_token" in data
        u = data["user"]
        assert u["email"] == "student@iphs.edu"
        assert u["role"] == "student"
        assert u.get("class") == "Class 7 — A"
        assert u.get("roll_no") == "IPHS-2025-074"
        # never leak password hash
        assert "password_hash" not in u

    def test_teacher_login(self, session):
        r = _login(session, *TEACHER)
        assert r.status_code == 200, r.text
        u = r.json()["user"]
        assert u["role"] == "teacher"
        assert u.get("dept") == "Languages"
        assert u.get("subject") == "English"

    def test_admin_login(self, session):
        r = _login(session, *ADMIN)
        assert r.status_code == 200, r.text
        u = r.json()["user"]
        assert u["role"] == "admin"
        assert u.get("designation") == "Principal"

    def test_login_wrong_password(self, session):
        # use unique email so it doesn't disturb brute force counter on real creds
        r = session.post(
            f"{API}/auth/login",
            json={"email": "student@iphs.edu", "password": "definitely-wrong"},
            timeout=15,
        )
        assert r.status_code == 401
        assert "Invalid email or password" in r.json().get("detail", "")


# ---------------------------------------------------------------------------
# Auth - me / logout
# ---------------------------------------------------------------------------
class TestMeLogout:
    def test_me_with_token(self, session, student_token):
        r = session.get(f"{API}/auth/me", headers={"Authorization": f"Bearer {student_token}"}, timeout=10)
        assert r.status_code == 200
        u = r.json()
        assert u["email"] == "student@iphs.edu"
        assert u["role"] == "student"
        assert "password_hash" not in u

    def test_me_without_token(self, session):
        # ensure no Authorization header
        r = requests.get(f"{API}/auth/me", timeout=10)
        assert r.status_code == 401

    def test_logout(self, session, teacher_token):
        r = session.post(f"{API}/auth/logout", headers={"Authorization": f"Bearer {teacher_token}"}, timeout=10)
        assert r.status_code == 200
        assert r.json() == {"ok": True}


# ---------------------------------------------------------------------------
# Brute-force lockout
# ---------------------------------------------------------------------------
class TestBruteForce:
    def test_brute_force_lockout(self):
        # NOTE: backend uses request.client.host which behind k8s ingress may be a
        # pod IP that varies request-to-request. We retry up to 30 times to ensure
        # the same pod sees >=5 failures.
        unique_email = f"bf-{uuid.uuid4().hex[:8]}@iphs.edu"
        last = None
        got_429 = False
        for i in range(30):
            r = requests.post(
                f"{API}/auth/login",
                json={"email": unique_email, "password": "nope"},
                timeout=15,
            )
            last = r
            if r.status_code == 429:
                got_429 = True
                break
        assert got_429, (
            f"Expected 429 after multiple failed attempts, last={last.status_code} "
            f"{last.text[:200]} -- brute force counter may be split across pods"
        )
        assert "Too many failed attempts" in last.json().get("detail", "")


# ---------------------------------------------------------------------------
# Public forms
# ---------------------------------------------------------------------------
class TestPublicForms:
    def test_admissions_post(self, session):
        payload = {
            "name": f"TEST_Admission {uuid.uuid4().hex[:6]}",
            "parent": "TEST_Parent",
            "phone": "9999999999",
            "grade": "Class 5",
            "message": "Please share fee structure.",
        }
        r = session.post(f"{API}/public/admissions", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("ok") is True
        assert isinstance(data.get("id"), str) and len(data["id"]) > 0

    def test_contact_post(self, session):
        payload = {
            "name": f"TEST_Contact {uuid.uuid4().hex[:6]}",
            "email": "test_contact@example.com",
            "phone": "8888888888",
            "subject": "Demo enquiry",
            "message": "Hello, this is a test message.",
        }
        r = session.post(f"{API}/public/contact", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("ok") is True
        assert isinstance(data.get("id"), str) and len(data["id"]) > 0

    def test_admissions_validation(self, session):
        # Missing required fields => 422
        r = session.post(f"{API}/public/admissions", json={"name": "x"}, timeout=10)
        assert r.status_code == 422

    def test_contact_validation_bad_email(self, session):
        r = session.post(
            f"{API}/public/contact",
            json={"name": "x", "email": "not-an-email", "phone": "1", "subject": "s", "message": "m"},
            timeout=10,
        )
        assert r.status_code == 422


# ---------------------------------------------------------------------------
# Portal data
# ---------------------------------------------------------------------------
class TestPortal:
    def test_announcements_requires_auth(self, session):
        r = requests.get(f"{API}/portal/announcements", timeout=10)
        assert r.status_code == 401

    def test_announcements_with_token(self, session, student_token):
        r = session.get(
            f"{API}/portal/announcements",
            headers={"Authorization": f"Bearer {student_token}"},
            timeout=10,
        )
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) >= 3
        titles = {item.get("title") for item in data}
        assert "Annual Sports Day registrations open" in titles
        # ensure ObjectId not leaked
        for item in data:
            assert "_id" not in item

    def test_portal_stats_admin(self, session, admin_token):
        r = session.get(
            f"{API}/portal/stats",
            headers={"Authorization": f"Bearer {admin_token}"},
            timeout=10,
        )
        assert r.status_code == 200
        data = r.json()
        assert "students" in data and "teachers" in data
        assert "admissions_open" in data and "messages" in data
