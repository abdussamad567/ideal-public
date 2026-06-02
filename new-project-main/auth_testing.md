# Auth Testing Playbook — IPHS Smart Campus

## Database
- DB: `iphs_portal`
- Collections: `users`, `login_attempts`, `announcements`, `admissions`, `contact_messages`
- Index: `users.email` unique

```
mongosh
use iphs_portal
db.users.find({}, {email:1, role:1}).pretty()
```
Expect 3 documents (admin/teacher/student). `password_hash` should start with `$2b$`.

## Demo Credentials
| Role    | Email              | Password   |
|---------|--------------------|------------|
| Admin   | admin@iphs.edu     | admin123   |
| Teacher | teacher@iphs.edu   | teacher123 |
| Student | student@iphs.edu   | student123 |

## API endpoints (all under /api)
- POST /api/auth/login `{email, password}` → user + sets `access_token` & `refresh_token` httpOnly cookies + `x-access-token` header
- GET  /api/auth/me (cookie or `Authorization: Bearer <token>`)
- POST /api/auth/logout (auth required)
- POST /api/auth/refresh
- POST /api/public/admissions `{name, parent, phone, grade, message}`
- POST /api/public/contact `{name, email, phone, subject, message}`
- GET  /api/portal/announcements (auth)
- GET  /api/portal/stats (auth)

## Curl
```
API=$(grep REACT_APP_BACKEND_URL /app/frontend/.env | cut -d= -f2)

# Login (cookie jar + grab token)
curl -c /tmp/c.txt -i -X POST "$API/api/auth/login" -H 'Content-Type: application/json' \
  -d '{"email":"admin@iphs.edu","password":"admin123"}'

# /me via cookie
curl -b /tmp/c.txt "$API/api/auth/me"

# /me via Bearer (read x-access-token from login response header)
```

## Frontend
- Axios uses `withCredentials: true` for cookie auth; also stores token in localStorage as fallback for cross-origin scenarios.
