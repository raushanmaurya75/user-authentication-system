# User Authentication System (MERN)

A signup / login application built with **React, Express, MongoDB, JWT and bcrypt**.

## Features

- User registration (name, email, password) with bcrypt password hashing
- Login with email and password, JWT generated on success
- Protected dashboard route, guarded by a JWT middleware
- Logout
- User information shown on the dashboard
- Bonus: token expiration (1 hour) and authorization (admin-only users list)

## Folder structure

```
server/    Express + MongoDB API (JWT auth, bcrypt, protected routes)
client/    React frontend (Vite)
```

## How to run

### 1. Backend

```bash
cd server
npm install
# create a .env file (copy .env.example) and put your MongoDB URI + JWT secret
npm start
```

Server runs on http://localhost:5000

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs on http://localhost:5173

### 3. Admin user (for the authorization part)

Register a normal user from the signup page. To get an admin account, run once:

```bash
cd server
npm run seed
```

It creates `admin@example.com` / `admin123` with role `admin`.
Log in with that account and open `/admin` to see the users list.
A normal user opening `/admin` gets `403 Access denied, admin only`.

## API routes

| Method | Route | Description |
| --- | --- | --- |
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login and get a JWT |
| GET | /api/auth/me | Get logged in user (protected) |
| POST | /api/auth/logout | Logout |
| GET | /api/auth/users | List all users (protected + admin only) |

The token is sent in the header as `Authorization: Bearer <token>`.
