# CE2 — Backend project

The Express/MongoDB backend is in `backend/`, organized into routes,
controllers, models, authentication, and database configuration. It exposes
REST endpoints under `/api`. The API-connected vanilla frontend is retained in
`frontend/`.

Configure `backend/.env` from `backend/.env.example`, then run from the
repository root:

```powershell
Set-Location "CE2/backend"
npm install
npm start
```

Run the API tests from `CE2/backend` with `npm test`.
