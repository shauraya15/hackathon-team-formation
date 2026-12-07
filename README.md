# Formfactor

Formfactor is a hackathon team-formation application that helps organizers create hackathons, register participants, and generate balanced teams based on participant skills.

## Features

- Organizer signup and login
- Participant signup and login
- Hackathon creation and management
- Participant registration
- Skill-based team generation
- Team results and analytics
- REST API built with Express
- MongoDB Atlas database integration
- Bearer-token authentication
- Role-based authorization
- Postman API collection
- Automated backend tests
- Render deployment configuration

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | Bearer Tokens, Role-Based Authorization |
| Testing | Node.js Test Runner, Postman |
| Deployment | Render |

## Project Structure

```text
hackathon-team-formation/
├── frontend/
│   ├── index.html
│   ├── src/
│   ├── styles/
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── src/
│   │   ├── config/
│   │   ├── auth.js
│   │   ├── models.js
│   │   └── routes.js
│   ├── tests/
│   ├── docs/
│   ├── .env.example
│   └── render.yaml
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js 18 or later
- npm
- MongoDB Atlas account and database
- Git

Verify your Node.js and npm versions:

```powershell
node --version
npm --version
```

## Running the Application Locally

### 1. Clone the Repository

```powershell
git clone <repository-url>
cd hackathon-team-formation
```

### 2. Install Dependencies

```powershell
cd backend
npm install
cd ../frontend
npm install
cd ../backend
```

### 3. Configure Environment Variables

Copy the example environment file:

```powershell
Copy-Item .env.example .env
```

Update `backend/.env` with your configuration:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority
JWT_SECRET=<long-random-private-secret>
CLIENT_ORIGIN=http://localhost:3000
```

### Environment Variables

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port used by the Express server | `3000` |
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://...` |
| `JWT_SECRET` | Private secret used to sign authentication tokens | A long random secret |
| `CLIENT_ORIGIN` | Allowed client origin for CORS | `http://localhost:3000` |

**Important:** Never commit `backend/.env` or expose your MongoDB credentials and JWT secret.

### 4. Build the React frontend

From the repository root:

```powershell
npm --prefix frontend run build
```

### 5. Start the Server

```powershell
npm start
```

For development with automatic server restarts:

```powershell
npm run dev
```

The application and API will be available at:

```text
http://localhost:3000/
```

Express serves the built React application and API from the same origin.

For frontend development with Vite, start the backend in one terminal and run
`npm --prefix frontend run dev` from the repository root in another. Open
`http://localhost:5173`; Vite proxies `/api` requests to the backend on port 3000.
The backend still requires a reachable MongoDB instance and its environment
variables.

### Deploying the frontend and backend separately

For a Vercel frontend and Render backend:

1. Set the Vercel project root directory to `frontend`, with `npm run build` as
   the build command and `dist` as the output directory.
2. Add the Vercel environment variable
   `VITE_API_BASE_URL=https://form-factor-api.onrender.com/api`.
3. Redeploy the Vercel frontend after setting the variable. Vite embeds it at
   build time.
4. Ensure the backend allows your frontend origin in `backend/server.js`'s
   `allowedOrigins` list, then redeploy the Render service if that list changes.

The default API base is `/api`, which is appropriate when Express serves both
the frontend and backend from one origin.

## Application Workflow

### Organizer Workflow

1. Create an organizer account.
2. Log in as an organizer.
3. Create a hackathon.
4. Add or manage hackathon details.
5. View registered participants.
6. Generate teams based on participant skills.
7. View generated teams and analytics.

### Participant Workflow

1. Create a participant account.
2. Log in as a participant.
3. Join an available hackathon.
4. Provide the required profile and skill information.
5. View participation and team results.

## Data Storage

The backend stores accounts, hackathons, participants, and generated team results in MongoDB through Mongoose.

Some frontend interface state, including session and dashboard-related information, may also be stored in the browser's `localStorage`. Clearing browser storage can remove that local frontend state.

## Architecture

```text
              React + Vite
                    |
                    v
                Express API
                    |
                    v
               MongoDB Atlas
```

### MVC Responsibilities

- **Models:** `backend/src/models.js` defines accounts, hackathons, participants, and team results.
- **Views:** `frontend/src/` contains the React application and `frontend/styles/` its presentation assets.
- **Routes and Controllers:** `backend/src/routes.js` validates requests, applies authentication and authorization, reads and writes models, and returns API responses.
- **Authentication:** `backend/src/auth.js` handles bearer-token authentication and role checks.
- **Configuration:** `backend/src/config/database.js` connects to MongoDB Atlas.
- **Server Entry Point:** `backend/server.js` configures Express, serves the frontend, and starts the API.

## API Endpoints

All API endpoints use the `/api` prefix.

| Method | Endpoint | Authentication |
|---|---|---|
| `GET` | `/api/health` | Not required |
| `GET` | `/api/skills` | Not required |
| `POST` | `/api/auth/signup` | Not required |
| `POST` | `/api/auth/login` | Not required |
| `GET` | `/api/auth/me` | Bearer token |
| `GET` | `/api/hackathons` | Bearer token |
| `POST` | `/api/hackathons` | Organizer |
| `GET` | `/api/hackathons/:hackathonId` | Bearer token |
| `POST` | `/api/hackathons/:hackathonId/participants` | Participant |
| `GET` | `/api/hackathons/:hackathonId/participants/me` | Participant |
| `GET` | `/api/hackathons/:hackathonId/participants` | Organizer |
| `POST` | `/api/hackathons/:hackathonId/teams/generate` | Organizer |
| `GET` | `/api/hackathons/:hackathonId/teams` | Bearer token |
| `GET` | `/api/hackathons/:hackathonId/analytics` | Organizer |

### Authentication Header

Protected requests should include:

```http
Authorization: Bearer <token>
```

### Health Check

```http
GET http://localhost:3000/api/health
```

Example response:

```json
{
  "status": "ok"
}
```

### Signup Example

```http
POST http://localhost:3000/api/auth/signup
Content-Type: application/json
```

Request body:

```json
{
  "name": "Example User",
  "email": "user@example.com",
  "password": "secure-password",
  "role": "participant"
}
```

### Login Example

```http
POST http://localhost:3000/api/auth/login
Content-Type: application/json
```

Request body:

```json
{
  "email": "user@example.com",
  "password": "secure-password"
}
```

The login response provides a bearer token for protected API requests.

## API Testing

API testing resources are available in:

```text
backend/docs/
```

Available files include:

- `formfactor-phase2.http`
- `formfactor-phase2.postman_collection.json`
- `formfactor-health.postman_collection.json`
- `formfactor-local.postman_environment.json`
- `formfactor-phase2.thunder-collection.json`

### Recommended Request Order

1. Check the health endpoint.
2. Retrieve supported skills.
3. Create an organizer account.
4. Log in as the organizer.
5. Create a hackathon.
6. Create a participant account.
7. Log in as the participant.
8. Register the participant for the hackathon.
9. List participants.
10. Generate teams as the organizer.
11. Retrieve the generated teams.
12. View analytics.

### Postman Setup

1. Import the collection from `backend/docs/`.
2. Import the `Formfactor Local` environment.
3. Select the imported environment.
4. Set `baseUrl` to:

```text
http://localhost:3000/api
```

5. Run the requests in the recommended order.

## Running Tests

From the `backend` directory:

```powershell
npm test
```

The test suite checks:

- API health status
- Supported skill categories
- Protected API routes and participant-only registration lookup
- CORS access for the local Vite development server

The tests do not require a live MongoDB connection for the covered cases.

## Deployment checklist

This repository includes `backend/render.yaml` as a deployment reference.

1. In Render, create a **New Web Service** from this GitHub repository.
2. Set the service root directory to `backend`.
3. Use the build and start commands in `backend/render.yaml`; the build compiles the React app before Express starts.
4. Configure the secret `MONGODB_URI` with the MongoDB Atlas connection string.
5. Set `CLIENT_ORIGIN` to the deployed service URL.
6. Confirm the deployed `/api/health` endpoint.
7. Update the Postman environment `baseUrl` to
   `<deployed-service-url>/api` and run the collection again.
8. Confirm the React frontend loads from the deployed backend and displays API data.
9. Keep this same GitHub repository containing both `frontend/` and `backend/`.

The Render build installs and builds the React frontend, which is served by
Express and uses same-origin `/api` requests. It does not need a separate
frontend deployment.
