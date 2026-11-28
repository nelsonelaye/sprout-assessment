# Task Manager

A small task management app. The React frontend lists tasks, creates tasks, updates status, and filters by status. The Express API stores tasks in PostgreSQL.

## Requirements

- Node.js 20 or later
- npm
- PostgreSQL 14 or later

## Install dependencies

From the repository root:

```bash
cd task-manager-be
npm install

cd ../task-manager-fe
npm install
```

## Environment variables

Copy the example files and fill in local values.

Backend:

```bash
cd task-manager-be
cp .env.example .env
```

`task-manager-be/.env`:

```
PORT=5000
DATABASE_URL=postgres://localhost:5432/task_manager
```

`DATABASE_URL` is the PostgreSQL connection string. If your local user needs a password, include it in the URL. `PORT` is the API port. If you omit it, the server falls back to `3000`.

Frontend:

```bash
cd task-manager-fe
cp .env.example .env
```

`task-manager-fe/.env`:

```
VITE_API_URL=http://localhost:5000
```

`VITE_API_URL` must match the backend URL. Restart the frontend after changing it.

## Database

Create the database, then run the schema script. The script creates the `tasks` table and inserts sample rows.

```bash
psql -d postgres -c "CREATE DATABASE task_manager;"
psql -d task_manager -f task-manager-be/sql/schema.sql
```

## Run the applications

Start the backend first, then the frontend.

Backend:

```bash
cd task-manager-be
npm run dev
```

The API listens on `http://localhost:5000` when `PORT=5000`.

- `GET /api/tasks`
- `POST /api/tasks`
- `PATCH /api/tasks/:id/status`

Frontend:

```bash
cd task-manager-fe
npm run dev
```

Open the Vite URL, `http://localhost:5173`.

## Run the automated tests

The Mocha tests call the API and need the same database as the app. PostgreSQL must be running, and `task-manager-be/.env` must point at `task_manager`.

```bash
cd task-manager-be
npm test
```

The tests cover listing tasks, creating a task, rejecting a missing title, updating a status, and requesting a task that does not exist.
