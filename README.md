<div align="center">

# 🌐 Full-Stack Projects

A centralized repository containing a collection of full-stack web applications built while learning and practicing modern web development.

[![Repository Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)]()
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg?style=flat-square)](https://opensource.org/licenses/ISC)

</div>

---

## 📖 About This Repository

This repository serves as an umbrella workspace for developing, organizing, and maintaining standalone full-stack web applications.

Each project inside this directory is self-contained with its own `backend/` and `frontend/` architecture, dependencies, environment configuration, and documentation.

---

## 📁 Repository Folder Structure

```plaintext
Full-Stack-projects/
│
├── FullStack-Note-Store-website/       # Full-stack personal note management system
│   ├── backend/                        # Express 5, MySQL, JWT auth, users & notes API
│   │   ├── db/                         # Database schema & connection pool
│   │   ├── src/                        # API routes, controllers, services, middleware & utils
│   │   ├── .env.example                # Backend environment variables template
│   │   ├── index.js                    # Server entry point
│   │   └── package.json                # Backend dependencies and scripts
│   ├── frontend/                       # React 19, Vite, Tailwind CSS v4, React Router & Axios
│   │   ├── src/                        # Pages, components, context, hooks & API services
│   │   ├── .env.example                # Frontend environment variables template
│   │   └── package.json                # Frontend dependencies and scripts
│   └── README.md                       # Project-specific documentation & setup guide
│
├── Adidas-Shoes/                       # Full-stack Adidas shoe e-commerce platform
│   ├── backend/                        # Express 5, MySQL, JWT, Google OAuth & Email OTP auth API
│   │   ├── db/                         # Database schema (`users`, `email_otp`) & connection pool
│   │   ├── src/                        # Auth routes, controllers, services, validation, middleware & utils
│   │   ├── .env.example                # Backend environment variables template
│   │   ├── index.js                    # Server entry point
│   │   └── package.json                # Backend dependencies and scripts
│   └── frontend/                       # React 19, Vite, Tailwind CSS v4 storefront UI
│       ├── src/                        # Pages, sections, product components & assets
│       └── package.json                # Frontend dependencies and scripts
│
├── [Future-Project-Name]/              # Additional full-stack projects added here
│
└── README.md                           # Main repository overview & directory guide (this file)
```

---

## 🗂️ Project Directory

| Project | Description | Tech Stack | Documentation |
| :--- | :--- | :--- | :--- |
| [**`FullStack-Note-Store-website`**](./FullStack-Note-Store-website/) | Personal note management app with JWT authentication, role-based access (`USER`/`ADMIN`), and full CRUD operations for notes and users. | **Backend:** Node.js, Express 5, MySQL, JWT, bcrypt<br>**Frontend:** React 19, Vite, Tailwind CSS v4, React Router, Axios | [Open Project README](./FullStack-Note-Store-website/README.md) |
| [**`Adidas-Shoes`**](./Adidas-Shoes/) | Adidas shoe e-commerce platform featuring local & Google OAuth authentication, email OTP verification, account linking, and a storefront landing page. *(In active development)* | **Backend:** Node.js, Express 5, MySQL, JWT, bcrypt, Google Auth, Nodemailer, express-validator<br>**Frontend:** React 19, Vite, Tailwind CSS v4 | [Open Project README](./Adidas-Shoes/README.md) |

> 📌 **Note:** Each project has its own `backend/` and `frontend/` folders with separate dependencies and scripts. Check the project's local `README.md` (when available) or `.env.example` files before running.

---

## 🛠️ Common Tech Stack

- **Backend:** Node.js (ES Modules), Express 5, MySQL (`mysql2`), JWT, bcrypt, dotenv, CORS
- **Frontend:** React 19, Vite 8, Tailwind CSS v4, react-icons
- **Tooling:** nodemon, Git

---

## 📐 Project Conventions

Projects added to this workspace follow these conventions:

1. **Self-Contained Apps**: Each project manages its own `backend/` and `frontend/` dependencies (`package.json`) and scripts independently.
2. **Environment Isolation**: Secrets and local credentials stay in `.env` files (ignored by Git), with `.env.example` templates committed for reference.
3. **Database Schemas**: SQL setup files live inside each project's `backend/db/schema.sql`.
4. **Dedicated Documentation**: Project-specific setup, API routes, and features belong in each project's own `README.md`.

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/bilalmustofa/Full-Stack-projects.git
   cd Full-Stack-projects
   ```

2. **Navigate into the project you want to run:**
   ```bash
   # Example:
   cd FullStack-Note-Store-website
   # or
   cd Adidas-Shoes
   ```

3. **Set up and start the backend:**
   ```bash
   cd backend
   npm install
   cp .env.example .env   # Fill in your MySQL, JWT, and other credentials
   # Import db/schema.sql into your MySQL database
   npm run dev
   ```

4. **Set up and start the frontend (in a new terminal):**
   ```bash
   cd frontend
   npm install
   # If the project has a .env.example file:
   cp .env.example .env
   npm run dev
   ```

---
