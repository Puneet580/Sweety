# Sweety — Blood Glucose Tracker

Sweety is a full-stack web application that allows users to
record, manage, and analyse their daily blood glucose readings.

Users can record up to four readings per day, manage their reading
history, and generate daily, month-to-date, and monthly reports.

[Video](#video-walkthrough) · [Setup](#installation-and-setup) · [Demo account](#demo-account) · [Screenshots](#screenshots) · [Testing](#testing) · [Notes](#notes)

## Video walkthrough

[Download the Sweety demo (MP4, 2 min 10 sec, 2.5 MB)](https://github.com/Puneet580/Sweety/raw/refs/heads/main/docs/Sweety-demo.mp4)

This silent, captioned walkthrough uses screen captures from a running local build with synthetic data. It covers sign-in, validation, adding and editing a reading, all three reports, an empty report, deletion and logout.

## Screenshots

These screenshots use synthetic data from the local demo account.

| Dashboard | Daily report |
| --- | --- |
| ![Reading form and history](docs/screenshots/dashboard.jpg) | ![Daily statistics and individual readings](docs/screenshots/daily.jpg) |

[Sign up](docs/screenshots/signup.jpg) · [Log in](docs/screenshots/login.jpg) · [Validation](docs/screenshots/validation.jpg) · [Month-to-date](docs/screenshots/mtd.jpg) · [Previous month](docs/screenshots/monthly.jpg)

## Features

### Authentication

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Protected frontend routes and backend APIs
- User-specific data access

### Blood Glucose Management

- Add, view, edit, and delete readings
- Four predefined daily time slots:
  - Morning (fasting)
  - After breakfast
  - After lunch
  - After dinner
- Reading history displayed in chronological slot order
- Frontend and backend validation
- PostgreSQL constraints for data integrity

### Reports

- Daily report
- Month-to-date report
- Previous calendar month report
- Highest glucose reading
- Lowest glucose reading
- Average reading rounded to one decimal place
- Total number of readings
- Daily reading breakdown
- Friendly empty states

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, JavaScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Database Driver | node-postgres (pg) |
| Authentication | JSON Web Token (JWT) |
| Password Hashing | bcrypt |
| Testing | Node.js Test Runner |
| Linting | Oxlint |
| Version Control | Git, GitHub |

The application uses the PERN stack: PostgreSQL, Express,
React, and Node.js.

## Project Structure

```text
Sweety/
├── backend/
│   ├── migrations/
│   │   ├── 001_create_users.sql
│   │   └── 002_create_readings.sql
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   │   ├── readings.validator.test.js
│   │   └── api.integration.js
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
```

## Application Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[API Service]
    B --> C[Express REST API]
    C --> D[Authentication Middleware]
    D --> E[Controllers]
    E --> F[Validation]
    E --> G[(PostgreSQL)]
```

The frontend communicates with the Express backend using REST APIs.

The backend handles authentication, validation, business logic,
database queries, and report generation.

## Prerequisites

Install the following before running the application:

- Node.js 24 recommended
- npm
- PostgreSQL (developed using PostgreSQL 17)
- Git
- PostgreSQL command-line tools: psql and createdb

Verify your installations:

```bash
node --version
npm --version
psql --version
git --version
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Puneet580/Sweety.git

cd Sweety
```

### 2. Install Dependencies

Install backend dependencies:

```bash
cd backend
npm ci
```

Install frontend dependencies:

```bash
cd ../frontend
npm ci
cd ..
```

### 3. Configure PostgreSQL

Make sure PostgreSQL is running.

For macOS users who installed PostgreSQL through Homebrew:

```bash
brew services start postgresql@17
```

From the project root, create the database using a PostgreSQL
role with database creation permissions:

```bash
createdb sweety
```

Run the database migrations:

```bash
psql -v ON_ERROR_STOP=1 -d sweety \
  -f backend/migrations/001_create_users.sql

psql -v ON_ERROR_STOP=1 -d sweety \
  -f backend/migrations/002_create_readings.sql
```

Run these migrations only when initializing a fresh database.

Ensure the database role configured in the backend environment
has access to the database, tables, and identity sequences.

### 4. Configure Backend Environment Variables

From the project root:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env`:

```env
PORT=8000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=sweety
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password

JWT_SECRET=your_generated_secret
JWT_EXPIRES_IN=1d

FRONTEND_URL=http://localhost:5173
```

Generate a secure JWT secret using:

```bash
openssl rand -hex 32
```

Use your actual PostgreSQL credentials.

Never commit `.env` files or real credentials to GitHub.

### 5. Configure Frontend Environment Variables

From the project root:

```bash
cp frontend/.env.example frontend/.env
```

Set the following value in `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000/api
```

### Demo account

After running both migrations and configuring the environment files, run this from the repository root on a local development database.

```bash
npm run seed --prefix backend
```

| Email | Password |
| --- | --- |
| `demo@sweety.example` | `SweetyDemo2026!` |

The script creates 139 synthetic readings across the last 35 days on a fresh database. It leaves today's **After dinner** slot open. Running it again fills missing slots without overwriting existing readings. The demo credentials are public. Use a separate account for personal data.

### 6. Start the Backend

Open a terminal:

```bash
cd backend
npm run dev
```

Backend URL:

http://localhost:8000

Health check:

http://localhost:8000/api/health

Expected response:

```json
{
  "status": "success",
  "server": "running",
  "database": "connected"
}
```

### 7. Start the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Frontend URL:

http://localhost:5173

Log in with the [demo account](#demo-account) or register a new account. Try adding an **After dinner** reading for today. Edit it, compare the three reports and delete it. Select a date before the sample period to see the empty state.

## Database Design

### Users Table

| Column | Description |
|--------|-------------|
| id | Primary key |
| name | User's full name |
| email | Unique email address |
| password_hash | bcrypt password hash |
| created_at | Account creation timestamp |

### Readings Table

| Column | Description |
|--------|-------------|
| id | Primary key |
| user_id | Foreign key referencing users |
| reading_date | Date of measurement |
| time_slot | Daily measurement slot |
| glucose_value | Integer glucose value in mg/dL |
| created_at | Creation timestamp |
| updated_at | Last update timestamp |

### Entity Relationship

```mermaid
erDiagram
    USERS ||--o{ READINGS : records

    USERS {
        integer id PK
        varchar name
        varchar email UK
        text password_hash
        timestamptz created_at
    }

    READINGS {
        integer id PK
        integer user_id FK
        date reading_date
        varchar time_slot
        integer glucose_value
        timestamptz created_at
        timestamptz updated_at
    }
```

A user can have multiple glucose readings.

A composite unique constraint on:

```text
(user_id, reading_date, time_slot)
```

prevents duplicate readings for the same user, date, and slot.

Together with the four allowed time slots, this also prevents
more than four readings per user per day.

## API Documentation

Base URL:

```text
http://localhost:8000/api
```

### Authentication Endpoints

| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| POST | /auth/signup | Register a new user | No |
| POST | /auth/login | Log in | No |
| GET | /auth/me | Get current user | Yes |

### Reading Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /readings | Create a reading |
| GET | /readings | Get user's readings |
| GET | /readings/:id | Get one reading |
| PUT | /readings/:id | Update a reading |
| DELETE | /readings/:id | Delete a reading |

All reading endpoints require authentication.

### Report Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /reports/daily?date=YYYY-MM-DD | Daily report |
| GET | /reports/month-to-date?date=YYYY-MM-DD | Month-to-date report |
| GET | /reports/monthly?date=YYYY-MM-DD | Previous month report |

All report endpoints require authentication.

### Authentication Header

Include the JWT returned by the login endpoint:

```http
Authorization: Bearer YOUR_TOKEN
```

### Example Signup Request

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "ExamplePassword123!"
}
```

### Example Login Request

```json
{
  "email": "test@example.com",
  "password": "ExamplePassword123!"
}
```

### Example Reading Request

```json
{
  "reading_date": "2026-10-15",
  "time_slot": "morning",
  "glucose_value": 110
}
```

Allowed time slots:

```text
morning
after_breakfast
after_lunch
after_dinner
```

### Example Daily Report Response

```json
{
  "type": "daily",
  "startDate": "2026-10-15",
  "endDate": "2026-10-15",
  "highest": 142,
  "lowest": 110,
  "average": 127.5,
  "count": 4,
  "readings": [
    {
      "id": 1,
      "slot": "morning",
      "value": 110
    },
    {
      "id": 2,
      "slot": "after_breakfast",
      "value": 142
    },
    {
      "id": 3,
      "slot": "after_lunch",
      "value": 126
    },
    {
      "id": 4,
      "slot": "after_dinner",
      "value": 132
    }
  ]
}
```

## Validation Rules

| Rule | Validation |
|------|------------|
| Glucose value required | Cannot be missing or empty |
| Glucose value range | Integer between 40 and 600 mg/dL |
| Reading date | Valid YYYY-MM-DD date |
| Future dates | Not allowed |
| Time slot | Must be one of four predefined slots |
| Duplicate readings | One reading per slot per day |
| Daily reading limit | Maximum four readings |
| Email | Valid and unique |
| Password | Minimum eight characters, maximum 72 UTF-8 bytes |
| Authentication | Valid JWT required for protected endpoints |
| Ownership | Users can access only their own data |

## Report Calculations

Reports are calculated using PostgreSQL aggregate functions:

- MAX() — Highest reading
- MIN() — Lowest reading
- AVG() — Average reading
- COUNT() — Total readings
- ROUND() — Round average to one decimal place

For a selected date of 15 October 2026:

| Report | Date Range |
|--------|------------|
| Daily | 15 October 2026 |
| Month-to-date | 1–15 October 2026 |
| Monthly | 1–30 September 2026 |

All date ranges are inclusive.

Monthly refers to the previous calendar month, not the current month.

When no readings exist, the report returns zero as the count
and null for highest, lowest, and average.

## Testing

The project uses Node.js's built-in test runner and strict assertions.

No additional backend testing dependencies are required.

### Unit Tests

Run from the backend folder:

```bash
npm test
```

Unit tests cover:

- Valid readings
- Missing glucose values
- Minimum and maximum boundaries
- Values outside the allowed range
- Decimal values
- Invalid time slots
- Invalid calendar dates
- Future dates

Latest verified results:

```text
Tests: 10
Passed: 10
Failed: 0
```

### API Integration Tests

Start the backend server before running integration tests.

In a separate backend terminal:

```bash
npm run test:integration
```

Integration tests cover:

- User registration and login
- Invalid credentials
- Unauthenticated requests
- Reading creation and modification
- Duplicate reading prevention
- Daily reading limit
- User data isolation
- Daily, month-to-date and monthly reports
- Reading deletion

Latest verified results:

```text
Tests reported by Node.js: 14
Passed: 14
Failed: 0
```

The integration count includes the parent test.

Integration tests create unique dummy user accounts and clean up
their readings afterward. The dummy user accounts remain in
the development database.

Run integration tests against a development database only.

### Overall Test Results

| Test Category | Passed | Failed |
|---------------|--------|--------|
| Unit Tests | 10 | 0 |
| Integration Tests | 14 | 0 |
| Total | 24 | 0 |

Latest verified run: 20 December 2026.

## Frontend Build and Linting

Create a production build:

```bash
cd frontend
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run the linter:

```bash
npm run lint
```

## Security Implementation

- Passwords are hashed using bcrypt.
- JWT authentication protects private endpoints.
- Parameterized SQL queries are used to prevent SQL injection.
- Reading and report queries are scoped to the authenticated user.
- Database constraints enforce reading integrity.
- Environment variables store database credentials and JWT secrets.
- CORS is configured to allow the frontend origin.
- Frontend protected routes restrict unauthenticated access.

These controls are intended for this assessment application
and do not constitute a production security certification.

## Notes

**Assumptions**

- Each user has one reading per slot per calendar day. The API uses Asia/Kolkata to reject future dates. The date picker defaults to the browser’s local date.
- Monthly means the full calendar month before the selected date. Averages include recorded values only. Missing slots do not count as zero.
- The app is for local assessment. It records glucose values in mg/dL and provides no medical advice.

**What I would improve with more time**

- Paginate reading history so long records load faster.
- Add automated browser tests for editing, validation messages and empty reports.
- Add a trend chart and let users choose their time zone.

## Author

Puneet Gupta

GitHub: https://github.com/Puneet580
