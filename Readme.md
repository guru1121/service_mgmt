# 🚀 Service Management Backend API

A secure and scalable RESTful backend API built with Node.js, Express, MySQL, and JWT authentication.

This project implements production-grade authentication including refresh token rotation and reuse detection.

---

## 📌 Features

- 🔐 JWT Authentication (Access + Refresh Tokens)
- ♻ Refresh Token Rotation
- 🚨 Refresh Token Reuse Detection
- 👥 Role-Based Access Control (Admin/User)
- 🔒 Protected Routes Middleware
- 🗄 MySQL Database Integration
- 📄 Pagination Support
- 🔑 Secure Logout (Refresh Token Invalidation)
- 🌍 RESTful API Design

---

## 🛠 Tech Stack

- **Backend:** Node.js, Express.js  
- **Database:** MySQL  
- **Authentication:** JSON Web Tokens (JWT)  
- **Security:** bcrypt  
- **Environment Management:** dotenv  

---

## 📂 Project Structure

service_mgmt/
│
├── controllers/
│ ├── auth.controller.js
│ ├── user.controller.js
│
├── middleware/
│ ├── verifyToken.js
│ ├── roleMiddleware.js
│
├── routes/
│ ├── auth.routes.js
│ ├── user.routes.js
│
├── config/
│ ├── db.js
│
├── app.js
├── server.js
└── .env


---

## 🔐 Authentication Flow

### 1️⃣ Login
- Generates short-lived Access Token
- Generates long-lived Refresh Token
- Stores refresh token in database

### 2️⃣ Access Protected Routes
Client must send:

Authorization: Bearer <access_token>


### 3️⃣ Refresh Token Rotation
- Old refresh token is removed
- New access + refresh tokens are generated
- New refresh token is stored in database

### 4️⃣ Refresh Token Reuse Detection
If a refresh token is reused:
- All active sessions are invalidated
- User must login again
- Prevents token replay attacks

### 5️⃣ Logout
- Deletes refresh token from database
- Prevents further token refresh

---

## 📡 API Endpoints

### 🔑 Auth Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /register | Register new user |
| POST | /login | Authenticate user |
| POST | /refresh-token | Rotate refresh token |
| POST | /logout | Logout user |

---

### 👤 User Routes (Protected)

| Method | Endpoint | Role |
|--------|----------|------|
| GET | /admin/dashboard | Admin |
| GET | /users | Admin |
| GET | /profile | User |

---

## 🗄 Database Schema

### users
- id
- name
- email
- password
- role

### refresh_tokens
- id
- user_id
- token
- created_at

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

PORT=3000
SECRET_KEY=your_access_secret
REFRESH_SECRET=your_refresh_secret
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=service_db


---

## ▶️ Installation & Setup

```bash
git clone https://github.com/yourusername/service_mgmt.git
cd service_mgmt
npm install
npm start
Server runs on:

http://localhost:3000
🔒 Security Highlights
Passwords hashed using bcrypt

Short-lived access tokens

Refresh token rotation implemented

Refresh token reuse detection

Role-based authorization

Secure logout mechanism

🚀 Future Improvements
HttpOnly Cookie-based authentication

Email verification

Forgot password flow

Rate limiting

Docker deployment

Redis caching


👨‍💻 Author
Gurunand Mourya
Backend Developer