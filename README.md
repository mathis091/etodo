# ETodo

**A full-stack, Kanban-style todo list app built with React, Express and MySQL, with JWT authentication and Docker support.**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js_22-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?style=flat-square&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL_8-4479A1?style=flat-square&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Docker](https://img.shields.io/badge/Docker_Compose-2496ED?style=flat-square&logo=docker&logoColor=white)

![ETodo dashboard](docs/assets/dashboard.png)

---

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
  - [Option 1: Docker Compose](#option-1-docker-compose)
  - [Option 2: Node.js and a local MySQL](#option-2-nodejs-and-a-local-mysql)
- [REST API](#rest-api)
- [Screenshots](#screenshots)
- [Known limitations](#known-limitations)
- [Team](#team)
- [Context](#context)

---

## Overview

ETodo is a task management web application. Users create an account, log in, and organise their tasks on a three-column board (**To Do**, **In Progress**, **Done**). Each task has a title, a description, a due date and a status, and shows a progress bar that tracks the time elapsed between its creation and its deadline.

The project is split into three parts:

- a **REST API** written with Node.js and Express, secured with JSON Web Tokens;
- a **MySQL** database (schema in [`e-todo.sql`](e-todo.sql));
- a **single-page frontend** built with React, Vite and Tailwind CSS (branded *SuperTask* in the UI, French interface).

The whole stack can be started with a single `docker compose up`.

## Features

**Authentication**
- Sign up and log in with email and password
- Passwords hashed with `bcryptjs`, sessions handled with a JWT (valid 24 hours) stored in `localStorage`
- Protected routes on the frontend (`/todo`, `/settings`) that redirect to `/login` when the token is missing or expired
- Show / hide password toggle on the login form

**Task board**
- Kanban dashboard with *To Do*, *In Progress* and *Done* columns and a task counter per column
- Create a task directly in a column (its status is set from the column where you clicked **+ Add Task**)
- Edit a task (title, description, due date, status) in a modal by clicking its card
- Delete a task (with a confirmation prompt)
- Deadline progress bar on each card, colour-coded from blue to red as the due date approaches, red once overdue

**Account and UI**
- Settings page to view the account (email, first name, last name, creation date) and update it
- Landing page with scroll-reveal animations
- Light / dark mode toggle
- Responsive layout with a burger menu on mobile
- Custom 404 page

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, React Router 7, Vite 7, Tailwind CSS 4, Axios, jwt-decode, lucide-react |
| Backend | Node.js 22, Express 5, mysql2, jsonwebtoken, bcryptjs, cors, dotenv |
| Database | MySQL 8 |
| DevOps | Docker, Docker Compose (with a MySQL healthcheck) |

## Project structure

```text
etodo/
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── index.js              # Express app entry point
│       ├── config/db.js          # MySQL connection pool
│       ├── middleware/auth.js    # JWT verification middleware
│       └── routes/
│           ├── auth/auth.js      # POST /register, POST /login
│           ├── user/user.js      # /user, /users/:id
│           └── todos/todos.js    # /todos, /user/todos
├── frontend/
│   ├── Dockerfile
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx               # Routes and landing page
│       ├── pages/                # Dashboard, Login, Register, Settings, NotFound
│       ├── components/           # Navbar, Footer, Column, TodoCard, TodoModal, ProtectedRoute
│       ├── services/             # Axios instance + todo API calls
│       └── utils/auth.js         # Token helpers
├── docs/assets/                  # README screenshots
├── docker-compose.yml            # database + backend + frontend
├── e-todo.sql                    # Database schema
└── .env                          # Environment configuration (see below)
```

## Getting started

### Prerequisites

- **Docker** and **Docker Compose**, or
- **Node.js 22** with npm, and **MySQL 8**

Clone the repository:

```bash
git clone https://github.com/mathis091/etodo.git
cd etodo
```

### Option 1: Docker Compose

1. Fill in the `.env` file at the root of the project (values below are placeholders):

   ```env
   # Database
   DB_NAME=etodo
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   DB_ROOT_PASSWORD=your_root_password
   DB_HOST=database
   DB_PORT=3306

   # Backend
   BACKEND_PORT=3000
   JWT_SECRET=your_jwt_secret

   # Frontend
   FRONTEND_PORT=5173
   VITE_API_URL=http://localhost:3000
   ```

2. Build and start the three services:

   ```bash
   docker compose up --build
   ```

   The database is initialised automatically with `e-todo.sql` on first start, and the backend waits until MySQL is healthy.

3. Open the app:

   | Service | URL |
   | --- | --- |
   | Frontend | http://localhost:5173 |
   | Backend API | http://localhost:3000 |
   | MySQL | `localhost:3307` (mapped to the container's 3306) |

Useful commands:

```bash
docker compose up -d              # run in the background
docker compose logs -f backend    # follow the logs of one service
docker compose down               # stop and remove containers (data is kept)
docker compose down -v            # also remove the database volume
```

### Option 2: Node.js and a local MySQL

1. **Create the database and a user** in MySQL:

   ```sql
   CREATE DATABASE etodo;
   CREATE USER 'your_db_user'@'localhost' IDENTIFIED BY 'your_db_password';
   GRANT ALL PRIVILEGES ON etodo.* TO 'your_db_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

2. **Import the schema**:

   ```bash
   mysql -u your_db_user -p etodo < e-todo.sql
   ```

3. **Configure the backend.** The server loads the `.env` file from the directory it is started from, and reads these variables:

   ```env
   BACKEND_PORT=3000
   SECRET=your_jwt_secret

   MYSQL_HOST=localhost
   MYSQL_USER=your_db_user
   MYSQL_PASSWORD=your_db_password
   MYSQL_DATABASE=etodo
   ```

4. **Install the dependencies**:

   ```bash
   cd backend && npm install && cd ..
   cd frontend && npm install && cd ..
   ```

5. **Run the backend** (terminal 1, from the repository root so the root `.env` is picked up):

   ```bash
   node backend/src/index.js
   # server running on port 3000
   ```

6. **Run the frontend** (terminal 2):

   ```bash
   cd frontend
   npm run dev
   ```

   Then open http://localhost:5173.

Other frontend scripts: `npm run build` (production build) and `npm run preview` (serve the build).

## REST API

Every route except `/register` and `/login` requires an `Authorization: Bearer <token>` header.

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/register` | Create an account (`email`, `password`, `name`, `firstname`) |
| `POST` | `/login` | Log in (`email`, `password`) and receive a JWT |
| `GET` | `/user` | Get the logged-in user |
| `GET` | `/user/todos` | Get the logged-in user's todos |
| `GET` | `/users/:id` or `/users/:email` | Get a user by id or email |
| `PUT` | `/users/:id` | Update a user (`email`, `password`, `firstname`, `name`) |
| `DELETE` | `/users/:id` | Delete a user (and their todos, via `ON DELETE CASCADE`) |
| `GET` | `/todos` | Get all todos |
| `GET` | `/todos/:id` | Get a todo by id |
| `POST` | `/todos` | Create a todo (`title`, `description`, `due_time`, `user_id`, `status`) |
| `PUT` | `/todos/:id` | Update a todo (same fields) |
| `DELETE` | `/todos/:id` | Delete a todo |

`status` is one of `not started`, `todo`, `in progress`, `done`.

### Example

```bash
# Register
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"your_password","name":"Doe","firstname":"Jane"}'

# Log in and get a token
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"your_password"}'
# {"token":"<jwt>"}

# List your todos
curl http://localhost:3000/user/todos -H "Authorization: Bearer <jwt>"
```

## Screenshots

Captured from the frontend running locally, with sample tasks.

| Landing page | Login |
| --- | --- |
| ![Landing page](docs/assets/home.png) | ![Login page](docs/assets/login.png) |

| Dashboard (light) | Dashboard (dark) |
| --- | --- |
| ![Dashboard in light mode](docs/assets/dashboard.png) | ![Dashboard in dark mode](docs/assets/dashboard-dark.png) |

| Edit task modal | Account settings |
| --- | --- |
| ![Edit task modal](docs/assets/edit-modal.png) | ![Settings page](docs/assets/settings.png) |

## Known limitations

This is a first-year school project; a few things are worth knowing before reusing it:

- The frontend API base URL is hard-coded to `http://localhost:3000` in `frontend/src/services/api.js` (`VITE_API_URL` is passed to the container but not read by the code).
- The backend listens on `BACKEND_PORT`, while `docker-compose.yml` passes the port to the backend container as `PORT`.
- Some landing-page sections (smart reminders, tags, team collaboration) are marketing copy and are not implemented in the app.
- Todo and user routes check that a token is valid, but not that the resource belongs to the logged-in user.

## Team

Built over three weeks in November 2025 by:

- **Mathis M.** ([@mathis091](https://github.com/mathis091))
- **Kilian P.** ([@KilianP34](https://github.com/KilianP34))
- **Oscar P.**

## Context

This project was made at **Epitech Montpellier** (Bachelor, class of 2028) as part of the first-year web module (**E-Todo** project). Its goal is to build a complete web application: a REST API, a relational database, an authenticated frontend and a containerised deployment.
