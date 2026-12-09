# Formfactor — Hackathon Team Formation

Formfactor helps hackathon organizers collect participant skills, create
balanced teams, and let participants see their registration and team
assignments. This repository contains the continuous-evaluation projects and
the React frontend.

**GitHub repository:** [shauraya15/hackathon-team-formation](https://github.com/shauraya15/hackathon-team-formation)

## Live deployments

| Service | Link |
|---|---|
| React frontend | [https://hackathon-team-formation.vercel.app](https://hackathon-team-formation.vercel.app) |
| Backend API | [https://form-factor-api.onrender.com](https://form-factor-api.onrender.com) |
| API health (includes database status) | [https://form-factor-api.onrender.com/api/health](https://form-factor-api.onrender.com/api/health) |

The API health endpoint was checked and returned HTTP 200 with MongoDB
connected. The frontend calls the Render API directly in production; locally,
Vite proxies `/api` to the backend at `http://localhost:3000`.

## Repository structure

```text
CE1/
  backend/       Express/MongoDB API for the API-connected vanilla frontend
  frontend/      API-connected HTML, CSS, and JavaScript frontend
  js/            Original CE1 JavaScript implementation
  pages/         Original CE1 HTML pages
  styles/        Original CE1 stylesheets
  screenshots/   Project screenshots
CE2/
  backend/
    src/
      config/    Database configuration
      controllers/
      models.js  Mongoose schemas and models
      routes.js  REST API routes
    tests/
    docs/        HTTP, Postman, and Thunder Client examples
  frontend/      API-connected vanilla frontend
FE/
  backend/       Express/MongoDB API used by the React deployment
  frontend/
    src/         React components and API client
    styles/
```

The original CE1 implementation at the root of `CE1/` is preserved and uses
browser `localStorage`. To run CE1 with database-backed storage, start
`CE1/backend`; it serves the API-connected frontend at
`http://localhost:3000`.

## Features

- Organizer and participant account signup and login.
- Hackathon creation and browsing.
- Participant registration with skills and a primary skill.
- Organizer participant roster and event analytics.
- Team generation and saved team assignments.
- React/Vite frontend, vanilla HTML/CSS/JavaScript frontends, and an
  Express/MongoDB backend organized with routes, controllers, and models.

## Technology

- **Frontend:** React 18, Vite, HTML, CSS, and browser JavaScript.
- **Backend:** Node.js, Express, Mongoose, MongoDB, and JWT authentication.
- **Hosting:** Vercel for the React frontend; Render for the API.

## Prerequisites

- Node.js 20 or newer and npm.
- MongoDB connection string (MongoDB Atlas or a local MongoDB instance).
- A strong, private JWT secret for any backend exposed outside localhost.

Each backend has an `.env.example`. Copy it to `.env` in that backend folder
and set `MONGODB_URI` and `JWT_SECRET`. Do not commit `.env` files or share
their secret values.

| Variable | Required | Purpose |
|---|---|---|
| `PORT` | No | Local port; defaults to `3000`. Render provides its own value. |
| `MONGODB_URI` | Yes | MongoDB connection string for the Formfactor database. |
| `JWT_SECRET` | Yes | Secret used to sign API authentication tokens. |
| `CLIENT_ORIGIN` | For cross-origin deployments | Allowed browser origin; for production, set it to the deployed React site. |
| `VITE_API_BASE_URL` | No | Frontend API base URL; use `/api` locally or the deployed API base in Vercel. |

## Run the React app locally

Open two PowerShell terminals from the repository root.

**Terminal 1 — backend:**

```powershell
Set-Location "FE/backend"
npm install
Copy-Item .env.example .env
# Edit .env and configure MONGODB_URI and JWT_SECRET before starting.
npm start
```

**Terminal 2 — frontend:**

```powershell
Set-Location "FE/frontend"
npm install
Copy-Item .env.example .env
npm run dev
```

Open the Vite URL printed in the terminal (normally
`http://localhost:5173`). The local `.env.example` sets `VITE_API_BASE_URL=/api`,
which uses the Vite proxy to reach `http://localhost:3000`.

## Run CE1

From the repository root, configure `CE1/backend/.env` from its example, then:

```powershell
Set-Location "CE1/backend"
npm install
Copy-Item .env.example .env
# Edit .env and configure MONGODB_URI before starting.
npm start
```

Open `http://localhost:3000` for the API-connected vanilla frontend. The
standalone original CE1 version can also be opened from `CE1/pages/index.html`;
that original version uses browser storage.

## Run CE2

From the repository root, configure `CE2/backend/.env` from its example, then:

```powershell
Set-Location "CE2/backend"
npm install
Copy-Item .env.example .env
# Edit .env and configure MONGODB_URI and JWT_SECRET before starting.
npm start
```

The API-connected vanilla frontend is in `CE2/frontend/`. Run the API tests
from the backend folder:

```powershell
npm test
```

## REST API

All routes below are prefixed with `/api`. Routes marked **Organizer** or
**Participant** require a bearer token for an account with that role.

| Method | Route | Access | Purpose |
|---|---|---|---|
| `GET` | `/health` | Public | API and database health |
| `GET` | `/skills` | Public | Supported skill categories |
| `POST` | `/auth/signup` | Public | Create an organizer or participant account |
| `POST` | `/auth/login` | Public | Authenticate by username or email |
| `GET` | `/auth/me` | Authenticated | Get the current account |
| `GET` | `/hackathons` | Public | List hackathons; optional `organizerId` filter |
| `POST` | `/hackathons` | Organizer | Create a hackathon |
| `GET` | `/hackathons/:hackathonId` | Public | Get hackathon details |
| `POST` | `/hackathons/:hackathonId/participants` | Participant | Register for a hackathon |
| `GET` | `/hackathons/:hackathonId/participants` | Authenticated | List registrations |
| `POST` | `/hackathons/:hackathonId/teams/generate` | Organizer | Generate and save teams |
| `GET` | `/hackathons/:hackathonId/teams` | Public | Get saved teams |
| `GET` | `/hackathons/:hackathonId/analytics` | Authenticated | Get participant and team statistics |

Example: `GET https://form-factor-api.onrender.com/api/health`.
Postman, Thunder Client, and `.http` examples are in
`CE2/backend/docs/`.

The main MongoDB collections are `Account`, `Hackathon`, `Participant`, and
`TeamResult`. Participant registrations are unique per account and hackathon;
participants choose 2–4 supported skills, including their primary skill.
Generated teams are saved per hackathon and require between 2 and 5
participants per requested team.

## Build and test

Build the React production assets:

```powershell
Set-Location "FE/frontend"
npm run build
```

Run API tests:

```powershell
Set-Location "CE2/backend"
npm test
```

The CE1 API has its own focused tests; run `npm test` from `CE1/backend`.

## Deployment

### React frontend — Vercel

1. Import this GitHub repository into Vercel.
2. Set the project root to `FE/frontend`.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Set the production environment variable
   `VITE_API_BASE_URL=https://form-factor-api.onrender.com/api`.
5. Redeploy after changing the environment variable or frontend source.

The frontend has a production default for this API URL, but setting the
environment variable explicitly in Vercel makes the deployment configuration
clear and easy to change.

### Backend API — Render

1. Create a Render Web Service from this repository.
2. Set the root directory to `FE/backend`.
3. Use `npm install` as the build command and `npm start` as the start command.
4. Configure `MONGODB_URI` with the database connection string.
5. Configure `JWT_SECRET` with a strong random value.
6. Set `CLIENT_ORIGIN=https://hackathon-team-formation.vercel.app`.
7. Check `https://form-factor-api.onrender.com/api/health` after deployment.

Render supplies `PORT` at runtime. The corresponding Render configuration is
in `FE/backend/render.yaml`.

## Troubleshooting

- **Health response says database unavailable:** check `MONGODB_URI` and that
  the database allows connections from the deployed Render service.
- **Browser reports a CORS error:** ensure `CLIENT_ORIGIN` exactly matches the
  Vercel site origin, with no trailing slash.
- **Frontend cannot reach the API:** verify `VITE_API_BASE_URL` in the Vercel
  production environment and redeploy the frontend.
- **401/403 API response:** sign in to obtain a bearer token and use an account
  with the required organizer or participant role.
