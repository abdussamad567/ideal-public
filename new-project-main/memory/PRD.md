# Ideal Public School — Smart Campus

## Stack
React 19 (JSX) · Framer Motion · Tailwind · Recharts | FastAPI · Motor (MongoDB) · PyJWT · bcrypt

## Theme
Cream/Orange across BOTH public site AND portal (no more dark).
- bg #fdfaf3 / #fbf5ea · accent #ea580c · soft #f97316 · text stone-900
- Fonts: Fraunces (display) + Outfit (body) + JetBrains Mono

## Public site (10 pages)
Home (14 sections), About, Academics, Admissions (form → MongoDB), Facilities, Faculty, Student Life, Gallery, News, Contact (form → MongoDB).
Sticky cream navbar with Portal Login + Apply Now buttons, WhatsApp float, dark Google Map embed re-styled for cream.

## Real Backend (FastAPI + MongoDB)
- POST /api/auth/login → returns `{user, access_token, refresh_token}` (Bearer, no cookies — avoids Cloudflare CORS rewrite)
- GET  /api/auth/me (Bearer)
- POST /api/auth/logout
- POST /api/auth/refresh
- POST /api/public/admissions (Admissions form)
- POST /api/public/contact (Contact form)
- GET  /api/portal/announcements, /api/portal/stats (auth)
- Brute force: 5 fails / 15 min lockout
- Indexes: users.email unique, login_attempts.identifier
- Auto-seeds 3 demo users on startup

## Auth (frontend)
AuthContext (`/app/frontend/src/context/AuthContext.jsx`) — axios instance, Bearer token in localStorage, ProtectedRoute with role guards.

## Demo credentials (`/app/memory/test_credentials.md`)
- admin@iphs.edu / admin123
- teacher@iphs.edu / teacher123
- student@iphs.edu / student123

## Premium Login (`/login`)
Cream split-screen, animated orange mesh blobs + floating particles, glass card, role tabs (Student/Teacher/Admin) with motion pill, floating-label inputs, password show/hide, auto-fill demo, shake on error.

## Dashboards (`/portal/{role}`) — all cream/orange now
- **Student** (`/portal/student`): attendance/marks/fees stats, performance area chart, radial attendance, today's timetable, subject bars, assignments, announcements
- **Teacher** (`/portal/teacher`): students/classes/reviews stats, class-wise bar chart, today's classes, recent activity, quick actions
- **Admin** (`/portal/admin`): 1527 students / 82 faculty / ₹84.2L / 91.4% stats, enrolment line, stage pie, students table, activity log

Layout: collapsible sidebar with active glow, topbar (search + notifs + profile dropdown with sign out / public-site link), page transitions.

## Next backlog
- P1: Build individual sidebar modules (Mark Attendance, Fee Manager, Result Upload, Notes Upload, Assignment Workflow) — currently ComingSoon stubs
- P1: Admin CRUD for students/teachers (create/update/delete + CSV import)
- P2: File uploads via object storage for notes/assignments
- P2: WebSocket real-time notifications + presence
- P2: Email notifications (Resend) on admission enquiry / contact submission
