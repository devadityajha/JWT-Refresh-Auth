#JWT-Refresh-Auth
A secure authentication system built with **JWT Access Tokens** and **Hashed Refresh Tokens**.  
This project demonstrates modern token-based authentication best practices, including short-lived access tokens, refresh token rotation, and secure storage using hashing techniques.

## 🚀 Features

- JWT **Access Tokens** with short expiry (e.g., 15m)
- **Hashed Refresh Tokens** stored securely in the database
- Refresh token rotation & invalidation on reuse detection
- Secure cookie (HTTPOnly) or DB-backed refresh token flow
- Middleware-protected routes with role-based access
- Environment-driven secrets & TTL configuration

## Tech Stack

- **Node.js** + **Express.js** – Backend framework
- **jsonwebtoken (JWT)** – Access & refresh token generation
- **bcrypt** & **crypto** – Password hashing & Refresh token hashing
- **MongoDB / Redis** – Secure token persistence
- **dotenv** – Environment configuration

## ⚡ Quick Start

```bash
git clone url
cd
npm install
npm run dev
```

