# FE — React frontend

The React/Vite frontend is in `frontend/`. It calls the Express API at `/api`;
the Vite development server proxies those requests to `http://localhost:3000`.
Run the backend from `backend/` with a valid MongoDB connection and JWT secret,
then run the frontend:

```powershell
Set-Location "backend"
npm install
npm start
```

From a second terminal opened at the repository root:

```powershell
Set-Location "FE/frontend"
npm install
npm run dev
```

Build the frontend by running `npm run build` from `FE/frontend`. In
production, configure `VITE_API_BASE_URL` to the deployed API base URL; see the
repository-root README for the live URLs and deployment steps.
