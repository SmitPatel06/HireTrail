# HireTrail 🚀

**Track every application. Land the job.**
A full-stack job application tracker with a drag-and-drop Kanban board, authentication, and per-user data.

🔗 **Live demo:** https://hire-trail-alpha.vercel.app
👀 **Try it without signing up:** click **"Try the demo"** on the login page
*(The backend runs on a free tier and may take ~1 minute to wake up on the first visit.)*

![HireTrail demo](docs/demo.gif)

## ✨ Features
- **Kanban board** with drag-and-drop between stages (Wishlist → Applied → Interview → Offer → Rejected)
- **Optimistic UI updates** with automatic rollback if the server fails
- **Dashboard** with stats and response rate
- **Job details page** with notes, posting links, and status history
- **Authentication**: sign up / log in with JWT, Argon2 password hashing
- **Per-user data isolation**: users only ever see their own applications
- Filter, sort, and persistent UI preferences

## 🛠️ Tech stack
| Layer | Tech |
|---|---|
| Frontend | React, Vite, React Router, dnd-kit, Context API |
| Backend | FastAPI, Pydantic, SQLAlchemy 2.0, Alembic |
| Auth | JWT (PyJWT), Argon2 (pwdlib), OAuth2 password flow |
| Database | PostgreSQL (Neon) with separate dev/prod branches |
| Deployment | Vercel (frontend), Render (backend), continuous deployment from GitHub |

## 🏗️ Architecture
```
React (Vercel)  ──HTTPS + JWT──▶  FastAPI (Render)  ──SQLAlchemy──▶  PostgreSQL (Neon)
```

## 💻 Run locally

### Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env          # then fill in DATABASE_URL and JWT_SECRET_KEY
alembic upgrade head
python -m app.seed            # optional: creates the demo account
fastapi dev app/main.py
```
API docs: http://127.0.0.1:8000/docs

### Frontend
```bash
cd frontend
npm install
echo VITE_API_URL=http://127.0.0.1:8000 > .env
npm run dev
```
App: http://localhost:5173

## 📚 What I learned
- Designing a REST API with proper status codes, validation, and partial updates (PATCH)
- Securing an API: password hashing, JWT, and preventing IDOR / user enumeration
- Managing schema changes safely with Alembic migrations
- Optimistic updates, custom hooks, and Context in React
- Deploying a monorepo with environment-specific configuration and CORS
