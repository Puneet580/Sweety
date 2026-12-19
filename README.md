# Sweety — Blood Glucose Tracker

Sweety lets each user record up to four glucose readings per day. Sign up, log in and open **Dashboard** to add, edit or delete readings. The home page shows sample data. The dashboard loads the signed-in user's records.

The frontend uses React, Vite and Tailwind CSS. The Express API stores data in PostgreSQL, hashes passwords with bcrypt and authenticates requests with JWTs.

## Run locally

Use Node.js 24 with npm and a running PostgreSQL server with the `createdb` and `psql` tools. The commands below assume your local PostgreSQL role can create databases.

### 1. Install dependencies and configure the app

From the repository root, run:

```sh
npm ci --prefix backend
npm ci --prefix frontend
cp -n backend/.env.example backend/.env
cp -n frontend/.env.example frontend/.env
```

Set these values in `backend/.env`. Keep actual credentials in the ignored environment file.

| Variable | Local setting |
| --- | --- |
| PORT | 8000 |
| DB_HOST, DB_PORT | localhost, 5432 |
| DB_NAME | sweety |
| DB_USER, DB_PASSWORD | Your local PostgreSQL role and its password |
| JWT_SECRET | Generate a private value with `openssl rand -hex 32` |
| JWT_EXPIRES_IN | 1d |
| FRONTEND_URL | http://localhost:5173 |

Set `VITE_API_URL=http://localhost:8000/api` in `frontend/.env`. Frontend environment variables are visible to the browser.

### 2. Initialize a fresh database

Run these commands once using the same database role as the API. Skip this step if both tables already exist.

```sh
createdb sweety
psql -v ON_ERROR_STOP=1 -d sweety -f backend/migrations/001_create_users.sql
psql -v ON_ERROR_STOP=1 -d sweety -f backend/migrations/002_create_readings.sql
```

### 3. Start both services

Run each command in a separate terminal from the repository root.

```sh
npm run dev --prefix backend
```

```sh
npm run dev --prefix frontend
```

Check [API health](http://localhost:8000/api/health) for `"database":"connected"`, then open [Sweety](http://localhost:5173). If Vite uses a different port, update FRONTEND_URL and restart the API.

## API

All paths below start with `/api`. Health, signup and login are public. For other requests, send `Authorization: Bearer <token>` using the token returned by login.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | /health | Check the API and database |
| POST | /auth/signup | Register with name, email and password |
| POST | /auth/login | Sign in with email and password |
| GET | /auth/me | Get the current user |
| GET, POST | /readings | List or create readings |
| GET, PUT, DELETE | /readings/:id | Fetch, replace or delete one reading |
| GET | /reports/daily?date=2026-12-15 | Selected day, including individual readings |
| GET | /reports/month-to-date?date=2026-12-15 | December 1–15, inclusive |
| GET | /reports/monthly?date=2026-12-15 | Previous calendar month, November 1–30 |

Example request body for creating or updating a reading:

```json
{
  "reading_date": "2026-12-15",
  "time_slot": "morning",
  "glucose_value": 105
}
```

Use a valid date no later than today in Asia/Kolkata and an integer from 40 to 600 mg/dL. Each user can enter one reading per date for each slot — `morning`, `after_breakfast`, `after_lunch` and `after_dinner`.

## Current limitations

- Report endpoints calculate the highest, lowest, average and count. The dashboard does not yet display these reports.
- The daily report query selects `slot`, but the migration defines `time_slot`. On a fresh database this causes HTTP 500. The query needs `time_slot AS slot` in `backend/src/controllers/reports.controller.js`.
- The backend test script is a placeholder.

## Manual checks

1. Register a test account, log in and add a morning reading. Refresh to confirm it persists.
2. Try a duplicate slot, a future date and a value of 601. Each should be rejected.
3. Edit the reading and check that the month-to-date report reflects the new value.
4. Sign in with a second account and confirm the first account's reading is hidden. Switch back and delete it.
5. Run `npm run build --prefix frontend` to check the production build.
