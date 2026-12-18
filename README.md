# OpsHarbor

[![CI](https://github.com/pmjp1509/OpsHarbor/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/pmjp1509/OpsHarbor/actions/workflows/ci.yml)

OpsHarbor is a workspace for teams that manage cloud services. It gives engineers one place to register services, assign operational work and follow incidents, deployments, maintenance and service changes across Development, Staging and Production.

## 1. Project Overview

Operational work can get scattered across chat messages, spreadsheets and separate ticket queues. OpsHarbor brings the service, owner, environment, priority and current status together in a shared workspace.

A workspace owner can invite team members, register services and create work items for the team. Members can update the status of work, assign ownership, set due dates and filter the list to find what needs attention.

OpsHarbor builds on the authentication and workspace foundation of my earlier [TeamSync project](https://github.com/pmjp1509/TeamSync), with the work-tracking model and interface adapted for cloud operations.

## 2. Features

- **Authentication:** email/password sign-up and login, with optional Google sign-in.
- **Workspaces:** create workspaces, invite members and manage roles and permissions.
- **Service catalogue:** register services and keep service information in one place.
- **Operational work items:** create, view, edit and delete incidents, deployments, maintenance activities and service changes.
- **Environment tracking:** classify work as Development, Staging or Production.
- **Priority and status:** use Critical, High, Medium and Low priorities and track work through Backlog, To Do, In Progress, In Review and Done.
- **Ownership:** assign work to workspace members and set due dates.
- **Search and filters:** filter by service, assignee, work type, environment, status and priority.
- **Dashboard:** view total, overdue and completed work alongside recent services and team activity.
- **Validation and access control:** validate API input and apply workspace role permissions.

## 3. Technologies Used

| Area | Technologies |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| UI | Tailwind CSS, shadcn/ui, Radix UI |
| Data and forms | TanStack Query, Axios, React Hook Form, Zod |
| Backend | Node.js, Express.js, TypeScript |
| Database | MongoDB, Mongoose |
| Authentication | Passport.js, cookie-session, bcrypt |
| Quality checks | TypeScript, ESLint, Node.js test runner, GitHub Actions |

## 4. Application Architecture

The client communicates with the Express API through REST endpoints. The backend validates requests, checks workspace permissions and passes business operations to service modules. Mongoose handles persistence in MongoDB.

```mermaid
flowchart TD
    A[React + TypeScript + Vite] -->|Axios / REST| B[Express API]
    B --> C[Routes and middleware]
    C --> D[Controllers and Zod validation]
    D --> E[Services]
    E -->|Mongoose| F[(MongoDB)]
    F --> G[Users and workspaces]
    F --> H[Members, services and work items]
```

The backend is organized into routes, controllers, validation schemas, services, models, configuration and middleware. The frontend is organized into pages, reusable components, API hooks, shared utilities and route definitions.

The main work-item fields are:

| Field | Values |
|---|---|
| Work type | Incident, Deployment, Maintenance, Change |
| Environment | Development, Staging, Production |
| Priority | Critical, High, Medium, Low |
| Status | Backlog, To Do, In Progress, In Review, Done |

The service catalogue uses the existing project/service model internally, so some backend identifiers still use the word `project`.

## 5. Setup and Installation

### Requirements

- Node.js 22 or newer
- npm
- MongoDB Atlas or another MongoDB deployment that supports transactions

OpsHarbor uses MongoDB transactions during account and workspace setup. A replica-set-enabled MongoDB deployment is required; a standalone local MongoDB server will not support those flows.

### Clone the repository

```bash
git clone https://github.com/pmjp1509/OpsHarbor.git
cd OpsHarbor
```

### Install and configure the backend

```powershell
cd backend
npm ci
Copy-Item .env.example .env
```

Edit `backend/.env` and set the following values:

| Variable | Description |
|---|---|
| `PORT` | API port (use `8000` for the default local setup) |
| `NODE_ENV` | Set to `development` locally |
| `MONGO_URI` | Your MongoDB connection string |
| `SESSION_SECRET` | A long, random session secret |
| `FRONTEND_ORIGIN` | `http://localhost:5173` for local development |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Optional Google OAuth credentials |
| `GOOGLE_CALLBACK_URL` | Backend Google OAuth callback URL |
| `FRONTEND_GOOGLE_CALLBACK_URL` | Frontend OAuth result URL |

Email/password sign-in works without Google OAuth credentials. Never commit your actual `.env` file or database credentials.

Initialize the workspace roles once for the database:

```bash
npm run seed
```

### Install and configure the frontend

Open a second terminal at the repository root:

```powershell
cd client
npm ci
Copy-Item .env.example .env
```

The default value in `client/.env` should be:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

## 6. Running the Application

Start the backend from the `backend` directory:

```bash
npm run dev
```

The API runs on port 8000 with the example configuration. Its health endpoint is:

```text
http://localhost:8000/health
```

Start the frontend from the `client` directory in the second terminal:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

### Useful commands

| Directory | Command | Purpose |
|---|---|---|
| `backend` | `npm run dev` | Start the API in development |
| `backend` | `npm run build` | Compile the backend |
| `backend` | `npm test` | Build and run backend unit tests |
| `backend` | `npm run seed` | Initialize workspace roles |
| `client` | `npm run dev` | Start the frontend |
| `client` | `npm run lint` | Run ESLint |
| `client` | `npm run build` | Type-check and build the frontend |

GitHub Actions runs the backend tests and frontend lint/build checks on pushes to `main` and pull requests targeting `main`.

## 7. Screenshots

The images below are placeholders. Replace them with screenshots of the running application before submitting the project.

### Dashboard

![OpsHarbor dashboard screenshot](./docs/screenshots/dashboard.png)

### Services

![OpsHarbor services screenshot](./docs/screenshots/services.png)

### Work items

![OpsHarbor work items screenshot](./docs/screenshots/work-items.png)

## 8. AI Development Experience

Code0 was used as an AI development assistant throughout the development of OpsHarbor. It helped with understanding the existing codebase, reviewing implementation decisions, identifying issues and improving the overall development workflow.

AI assistance was primarily used for:

- Understanding the application architecture and the interaction between the React frontend, Express API and MongoDB models.
- Reviewing the work-item creation and update flow across frontend forms, API routes, controllers, validation schemas and database models.
- Examining API filtering, search and pagination behaviour.
- Investigating implementation issues and evaluating possible fixes.
- Reviewing build errors, test results and frontend linting feedback.

AI-generated suggestions were reviewed against the actual source code before being incorporated. The application was also verified through backend compilation and unit tests, frontend ESLint checks and a production build through GitHub Actions.

AI assistance was used as a development aid rather than as a replacement for code review and testing.

## 9. AI-Assisted Development Tasks

The following development and review activities were completed with assistance from Code0 during the development of OpsHarbor.

### 9.1 Understanding the Work-Item Flow

**Activity:**

Reviewed how a work item moves through the application, starting from the React form and API request to the Express route, controller, validation layer, service and Mongoose model.

**How AI helped:**

Helped trace the flow across multiple files, understand the responsibility of each layer and identify areas where frontend and backend field definitions needed to remain consistent.

### 9.2 Reviewing Database Models and Validation

**Activity:**

Examined the Task Mongoose schema and request validation for work type, environment, priority and status.

**How AI helped:**

Helped understand schema constraints, default values, enum definitions and the relationship between request validation and database-level validation.

### 9.3 Reviewing API Filters and Pagination

**Activity:**

Reviewed the work-item listing API, including keyword search, status, priority, environment, work type, service filters and pagination parameters.

**How AI helped:**

Helped inspect the query-building logic, understand how multiple filters interact and review safeguards for pagination and search input.

### 9.4 Reviewing Create and Edit Forms

**Activity:**

Reviewed the React work-item creation and editing forms, including required fields, default values, date handling, assignee selection and API payloads.

**How AI helped:**

Helped follow form state through validation and API submission, identify potential edge cases and evaluate consistency between create and update operations.

### 9.5 Build and Regression Verification

**Activity:**

Reviewed backend build and unit-test feedback, frontend linting results and production build output.

**How AI helped:**

Helped interpret errors, narrow down potential causes and identify relevant areas for further testing. Final verification was performed through the project's test and GitHub Actions workflows.

**Verification:** Backend compilation and unit tests, frontend ESLint checks and the production build were completed successfully in GitHub Actions.