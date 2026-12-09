# CE1 — Vanilla JavaScript project

The original CE1 implementation is retained at this folder's root
(`index.html`, `pages/`, `styles/`, and `js/`). An API-connected vanilla
frontend is in `frontend/`; the Express/MongoDB API in `backend/` serves that
frontend and exposes the `/api` endpoints.

Configure `backend/.env` from `backend/.env.example`, then run:

```powershell
Set-Location "backend"
npm install
npm start
```

Open `http://localhost:3000`; check API status at `/api/health`. The original
standalone frontend at the folder root still uses browser `localStorage`.
