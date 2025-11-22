# Scalable Web App (React + Express + Postgres)

Modern full-stack starter with JWT authentication, profile management, and task CRUD. Frontend is a Vite + React + Tailwind dashboard; backend is Express with Postgres, bcrypt hashing, JWT cookies, and validation.
<img width="3406" height="2022" alt="image" src="https://github.com/user-attachments/assets/bf4fb7ed-fdfe-447c-85c5-54fa7088a5e9" />
<img width="3402" height="1888" alt="image" src="https://github.com/user-attachments/assets/107145dc-6607-4ef5-a9a8-480d5d664a2e" />


## Project Layout
- `frontend/` – React app with protected routes, dashboard, filters, task CRUD, client-side validation.
- `backend/` – Express API (`/api`) with JWT auth, profile routes, and Postgres-backed tasks.
- `.env.example` files in each package list required environment variables.

## Prerequisites
- Node 18+
- Postgres database (local or cloud). Example connection string is provided below.

## Setup & Run
1) **Backend**
   ```bash
   cd backend
   cp .env.example .env          # update DATABASE_URL, JWT_SECRET, CLIENT_ORIGIN
   npm install
   npm run migrate               # applies SQL in db/migrations (requires Postgres up)
   npm run dev                   # starts API on PORT (default 4000)
   ```
   API base URL defaults to `http://localhost:4000/api`.

2) **Frontend**
   ```bash
   cd frontend
   cp .env.example .env          # points to your backend API base
   npm install
   npm run dev                   # opens Vite dev server (default http://localhost:5173)
   ```

## API Overview (JWT via httpOnly cookie)
- `POST /api/auth/signup` – create account (name, email, password>=8)
- `POST /api/auth/login` – authenticate, sets JWT cookie
- `POST /api/auth/logout` – clears cookie
- `GET /api/profile` – current user (protected)
- `PUT /api/profile` – update name (protected)
- `GET /api/tasks` – list tasks with optional `status` and `search` query params (protected)
- `POST /api/tasks` – create task `{ title, description?, status? }` (protected)
- `GET /api/tasks/:id` – fetch single task (protected)
- `PUT /api/tasks/:id` – update task fields (protected)
- `DELETE /api/tasks/:id` – delete task (protected)

## Security & Validation
- Passwords stored as bcrypt hashes.
- JWT signed with `JWT_SECRET`, verified in middleware; cookie is httpOnly + SameSite.
- Input validation via `express-validator` for auth, profile, and task routes.
- Helmet, CORS (with credentials), and centralized error handling enabled.

## Notes
- Ensure Postgres is reachable before running migrations/startup (`DATABASE_URL` like `postgresql://user:pass@localhost:5432/taskapp`).
- Frontend uses `withCredentials` requests; keep `CLIENT_ORIGIN` aligned with the Vite dev URL in backend `.env`.
- Build check already executed once via `npm run build` inside `frontend/`.
