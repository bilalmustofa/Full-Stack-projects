<div align="center">

# 👟 Adidas Shoes E-Commerce Application

A full-stack Adidas shoe e-commerce platform featuring local & Google OAuth authentication, email OTP verification, and a modern React storefront.

[![Node.js](https://img.shields.io/badge/Node.js-v18+-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-v5.x-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0+-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![JWT](https://img.shields.io/badge/JWT-Secure%20Auth-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## 📌 Features

- **Email & Password Authentication**: Register, verify email via 6-digit OTP, resend OTP, and log in with bcrypt-hashed passwords and signed JWT bearer tokens.
- **Google OAuth Integration**: Sign in with Google, link a Google account to an existing local account, or set a local password for Google-only accounts (`local`, `google`, `both` auth providers).
- **Secure Password Management**: Forgot/reset password via hashed 6-digit email OTP (5-minute TTL, max 5 attempts, timing-safe SHA-256 comparison, atomic consumption) and authenticated password change.
- **Profile & Session Endpoints**: Fetch authenticated user profile (`GET /api/auth/me`) with safe account metadata (`has_password`, `google_linked`) and stateless logout.
- **Email Delivery**: Automated OTP verification and password reset emails powered by Nodemailer (SMTP).
- **Safe SQL Execution**: MySQL connection pooling and parameterized prepared statements using `mysql2/promise`.
- **Storefront UI**: Responsive React landing page with Header (TopBar & NavBar), Hero, Featured Products, Promotion Banner, Recommended Products, Brand History, Most Interesting, and Footer sections.

> 🚧 **Status:** Authentication backend and storefront landing page are complete. Upcoming modules include product catalog APIs, cart & orders, Chapa payments, AI recommendations, and frontend auth pages.

---

### 🛠️ Tech Stack

#### **Backend**
| Technology | Description |
| :--- | :--- |
| **Node.js** | Server-side JavaScript runtime (ES Modules) |
| **Express 5** | Minimalist web application framework |
| **MySQL2** | MySQL driver with native Promises and connection pooling |
| **Bcrypt** | Cryptographic salt hashing for user passwords |
| **JSONWebToken** | Stateless, signed bearer token authentication |
| **Google Auth Library** | Server-side Google OAuth ID token verification |
| **Nodemailer** | SMTP email delivery for OTP verification and password resets |
| **Express Validator** | Request payload validation and sanitization |
| **HTTP Status Codes** | Consistent semantic HTTP status constants |
| **Dotenv** | Isolated environment variable management |

#### **Frontend**
| Technology | Description |
| :--- | :--- |
| **React 19** | Component-based UI library |
| **Vite 8** | Fast development server and production bundler |
| **Tailwind CSS v4** | Utility-first CSS framework |
| **React Icons** | Icon library for UI elements |

---

## 📁 Folder Structure

```plaintext
Adidas-Shoes/
├── backend/
│   ├── db/
│   │   ├── config.js               # MySQL connection pool & safeExecute helper
│   │   └── schema.sql              # Database tables (users, email_otp)
│   ├── src/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── controller/     # Auth route handlers
│   │   │   │   ├── routes/         # Express router for /api/auth
│   │   │   │   ├── service/        # Auth & Google OAuth business logic
│   │   │   │   └── validation/     # express-validator rules
│   │   │   └── routes.js           # Main API router gateway
│   │   ├── middleware/             # JWT auth, validation & error handlers
│   │   └── utils/                  # JWT, OTP generator, mailer & custom errors
│   ├── .env.example                # Backend environment variables template
│   ├── index.js                    # Server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── assets/                 # Images and icons
│   │   ├── components/             # Reusable product components
│   │   ├── pages/                  # Home page
│   │   ├── sections/               # Header, Hero, Products, Promotion, Footer, etc.
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

---

### 🗄️ Database Schema

Defined in [`backend/db/schema.sql`](./backend/db/schema.sql):

- **`users`**: Stores user profiles, hashed passwords (nullable for Google-only accounts), `google_id`, `auth_provider` (`'local'`, `'google'`, `'both'`), `email_verified`, and timestamps.
- **`email_otp`**: Stores SHA-256-hashed 6-digit OTPs with `purpose` (`'email_verification'`, `'google_link'`, `'password_reset'`), attempt tracking, expiration, and consumed/invalidated timestamps.

---

### 🔌 API Endpoints Reference

Base URL: `http://localhost:4000`

#### **Health Check**
| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/checker` | Verify server responsiveness and status | Public |

#### **Authentication (`/api/auth`)**
| Method | Endpoint | Description | Access | Headers |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new local user and send verification OTP | Public | — |
| `POST` | `/api/auth/verify-email-otp` | Verify email address using 6-digit OTP | Public | — |
| `POST` | `/api/auth/resend-email-otp` | Invalidate old OTPs and send a new verification OTP | Public | — |
| `POST` | `/api/auth/login` | Authenticate email & password and receive JWT | Public | — |
| `POST` | `/api/auth/google` | Authenticate or register using a Google ID token | Public | — |
| `POST` | `/api/auth/google/link` | Link a Google account to the authenticated user | Private | `Authorization: Bearer <token>` |
| `POST` | `/api/auth/set-password` | Set a local password for a Google-only account | Private | `Authorization: Bearer <token>` |
| `GET` | `/api/auth/me` | Get the authenticated user's safe profile | Private | `Authorization: Bearer <token>` |
| `POST` | `/api/auth/forgot-password` | Send a password reset OTP email (non-enumerating) | Public | — |
| `POST` | `/api/auth/reset-password` | Verify reset OTP and set a new password | Public | — |
| `POST` | `/api/auth/change-password` | Change password for an account with a local password | Private | `Authorization: Bearer <token>` |
| `POST` | `/api/auth/logout` | Log out the current user (client discards JWT) | Private | `Authorization: Bearer <token>` |

---

## 🚦 Getting Started

### Prerequisites

Ensure you have the following installed locally:
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- [npm](https://www.npmjs.com/)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/) (v8.0+)
- A Gmail account with an App Password (for SMTP OTP emails)
- A Google OAuth Client ID (for Google Sign-In)

### 1. Clone the Repository
```bash
git clone https://github.com/bilalmustofa/Full-Stack-projects.git
cd Full-Stack-projects/Adidas-Shoes
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

Fill in the required variables in `backend/.env`:
```env
PORT=4000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=your_database_name

JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=5h

# Email config (SMTP)
EMAIL_USER=your_email@gmail.com
EMAIL_APP_PASSWORD=your_16_character_google_app_password
EMAIL_SERVICE=gmail

CLIENT_URL=http://localhost:5173

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id

# Planned integrations
OPENAI_API_KEY=your_openai_api_key
CHAPA_SECRET_KEY=your_chapa_test_key
```

### 3. Initialize the Database
Create your database in MySQL and run `backend/db/schema.sql`:
```bash
mysql -u root -p your_database_name < db/schema.sql
```

### 4. Run the Backend Server
```bash
# Development mode (auto-reload with nodemon)
npm run dev

# Production mode
npm start
```

The server will output:
```text
Server running on port http://localhost:4000
MySQL database connected successfully.
```

### 5. Frontend Setup (New Terminal)
```bash
cd ../frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` by default.

---

## 📄 License

This project is licensed under the **ISC** License.
