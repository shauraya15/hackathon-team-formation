# Formfactor — Project Phases

This repository contains the project deliverables for all three evaluation
phases. Each phase is kept in its own folder so its implementation and files
remain easy to review.

| Folder | Deliverable |
|---|---|
| [`CE-1/`](./CE-1/) | Phase 1 frontend built with HTML, CSS, and JavaScript |
| [`CE-2/`](./CE-2/) | Phase 2 HTML/CSS/JavaScript frontend and Express/MongoDB API |
| [`Final Evaluation/`](./Final%20Evaluation/) | Final React frontend and Express/MongoDB API |

## Final Evaluation

The React/Vite frontend is in `Final Evaluation/frontend`; the Express backend
and API are in `Final Evaluation/backend`.

### Local development

Install dependencies from the repository root:

```powershell
npm --prefix "Final Evaluation/backend" install
npm --prefix "Final Evaluation/frontend" install
```

Configure `Final Evaluation/backend/.env` using
`Final Evaluation/backend/.env.example`. The backend needs a MongoDB connection
and a JWT secret.

Start the backend from a terminal:

```powershell
Set-Location "Final Evaluation/backend"
npm run dev
```

In another terminal, start Vite:

```powershell
npm --prefix "Final Evaluation/frontend" run dev
```

Open `http://localhost:5173`. Vite proxies `/api` to the backend at
`http://localhost:3000`.

### Deploy the separate frontend and backend

- **Vercel:** set the project root to `Final Evaluation/frontend`, build command
  to `npm run build`, and output directory to `dist`. Add
  `VITE_API_BASE_URL=https://form-factor-api.onrender.com/api` to the Vercel
  Production environment, then redeploy.
- **Render:** set the service root directory to `Final Evaluation/backend`,
  build command to `npm install`, and start command to `npm start`. Configure
  `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_ORIGIN` (the Vercel site URL).
- The backend CORS allowlist includes
  `https://hackathon-team-formation.vercel.app`. Add your exact frontend origin
  to `Final Evaluation/backend/server.js` if it differs.

The React client reads `VITE_API_BASE_URL` at build time. Its default `/api`
works when the frontend and API are served from the same origin; the Vercel
environment variable is required when they are deployed separately.

## Backend tests

Run the API tests from the Final Evaluation backend:

```powershell
npm --prefix "Final Evaluation/backend" test
```
