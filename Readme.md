📌 Service Management Backend API

A secure and scalable backend API built with Node.js, Express, MySQL, and JWT Authentication.
This project implements production-level authentication with refresh token rotation and reuse detection.

🚀 Features

🔐 JWT Authentication (Access + Refresh Tokens)

♻ Refresh Token Rotation

🚨 Refresh Token Reuse Detection

👥 Role-Based Authorization (Admin/User)

🔑 Protected Routes Middleware

🗄 MySQL Database Integration

📄 Pagination Support

🔒 Secure Logout (Invalidate refresh token)

🌍 RESTful API Architecture

🛠 Tech Stack

Backend: Node.js, Express.js

Database: MySQL

Authentication: JSON Web Tokens (JWT)

Security: bcrypt, token rotation

Environment Config: dotenv

📂 Project Structure
service_mgmt/
│
├── controllers/
│   ├── auth.controller.js
│   ├── user.controller.js
│
├── middleware/
│   ├── verifyToken.js
│   ├── roleMiddleware.js
│
├── routes/
│   ├── auth.routes.js
│   ├── user.routes.js
│
├── config/
│   ├── db.js
│
├── app.js
├── server.js
└── .env

🔐 Authentication Flow
1️⃣ Login

Generates Access Token (short-lived)

Generates Refresh Token (long-lived)

Stores refresh token in database

2️⃣ Access Protected Routes

Requires Authorization: Bearer <access_token>

3️⃣ Refresh Token Rotation

On refresh request:

Old refresh token is deleted

New access + refresh tokens are generated

New refresh token stored in DB

4️⃣ Reuse Detection

If a refresh token is used again after rotation:

System detects reuse

All user sessions are invalidated

User must login again

5️⃣ Logout

Deletes refresh token from database

Prevents future token refresh

📡 API Endpoints
🔑 Auth Routes
Method	Endpoint	Description
POST	/register	Register new user
POST	/login	Login user
POST	/refresh-token	Rotate refresh token
POST	/logout	Logout user
👤 User Routes (Protected)
Method	Endpoint	Role Required
GET	/admin/dashboard	Admin
GET	/users	Admin
GET	/profile	User
🗄 Database Tables
users

id

name

email

password

role

refresh_tokens

id

user_id

token

created_at

⚙️ Environment Variables

Create a .env file:

PORT=3000
SECRET_KEY=your_access_secret
REFRESH_SECRET=your_refresh_secret
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=service_db

▶️ Installation & Setup
git clone https://github.com/yourusername/service_mgmt.git
cd service_mgmt
npm install
npm start


Server runs on:

http://localhost:3000

🔐 Security Highlights

Passwords hashed using bcrypt

Access tokens short expiry

Refresh token rotation implemented

Reuse detection to prevent token replay attacks

Role-based route protection

🎯 Future Improvements

HttpOnly Cookie-based Authentication

Email Verification

Forgot Password Flow

Rate Limiting

Docker Deployment

Redis Integration

👨‍💻 Author

Gurunand Mourya
Backend Developer