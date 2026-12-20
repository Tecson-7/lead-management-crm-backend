# Lead Management CRM – Backend (Node.js + Express)

REST API for a **Lead Management CRM** that helps a small sales team record, track and update sales leads in one place instead of spreadsheets.

**Frontend repo:** [lead-crm-frontend](https://github.com/Tecson-7/lead-crm-frontend) · **Live app:** https://lead-crm-frontend-eta.vercel.app

---

## Tech Stack

Node.js · Express · MySQL (`mysql2`) · JWT (`jsonwebtoken`) · bcrypt (`bcryptjs`) · CORS · nodemon

## Features

- **User authentication** – register and log in; passwords hashed with bcrypt, login returns a JWT valid for 1 day
- **Protected lead APIs** – every lead route requires a valid JWT (custom auth middleware)
- **Lead management (CRUD)** – create, list, update and delete leads with name, phone, email, source and status
- **SQL injection safe** – all queries use parameterised `?` placeholders

## Architecture

```
React frontend ──HTTP + JWT──▶ Express API ──mysql2──▶ MySQL

routes → middleware (JWT check) → controllers → db
```

```
├── server.js            App entry: CORS, JSON parsing, route mounting
├── config/db.js         MySQL connection
├── routes/              authRoutes, LeadRoutes
├── middleware/          JWT authentication middleware
└── controllers/         authController, leadController
```

## API Overview

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | – | Register a user |
| POST | `/api/auth/login` | – | Log in, returns JWT |
| GET | `/api/leads` | JWT | List all leads |
| POST | `/api/leads` | JWT | Create a lead |
| PUT | `/api/leads/:id` | JWT | Update a lead |
| DELETE | `/api/leads/:id` | JWT | Delete a lead |

## Getting Started

**Prerequisites:** Node.js 18+, MySQL 8

1. Create the database and tables:

```sql
CREATE DATABASE lead_crm;
USE lead_crm;
CREATE TABLE users (
id INT AUTO_INCREMENT PRIMARY KEY,
email VARCHAR(255) UNIQUE NOT NULL,
password VARCHAR(255) NOT NULL
);
CREATE TABLE leads (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(255), phone VARCHAR(20), email VARCHAR(255),
source VARCHAR(100), status VARCHAR(50)
);
```

2. Set your MySQL connection details (host, user, password, database) in `config/db.js`.
3. Install and run:

```bash
npm install
npm run dev
```

The API runs on `http://localhost:5000`.

## Future Improvements

- Search, filters and pagination for leads
- Lead status pipeline with fixed stages (New → Contacted → Qualified → Won/Lost)
- Input validation and a dashboard with lead statistics

## Author

**Tecson T** – Software Developer (Fresher) · [GitHub](https://github.com/Tecson-7)
