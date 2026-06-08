# 🚀 MERN Stack Task Manager (Backend API)

Welcome to the backend architecture of our Task Manager application! This repository features a completely containerized, secure, and robust RESTful API built with the **MERN Stack (Node.js, Express, MongoDB)**, structured cleanly with MVC architecture, and orchestrated smoothly using **Docker**.

---

## 🛠️ Tech Stack & Features

- **Runtime Environment:** Node.js (v18-alpine)
- **Framework:** Express.js
- **Database:** MongoDB (Official Docker Image)
- **Object Modeling:** Mongoose
- **Authentication:** JWT (JSON Web Tokens) with custom verification middleware
- **Security:** Password hashing via `bcrypt`
- **Containerization:** Docker & Docker Compose (with automatic volume mapping for hot-reloads)

---

## 📁 Project Architecture

The backend code follows a strictly clean, scalable, and professional folder structure:

```text
├── config/             # Database connection setups
├── controllers/        # Business logic & route handlers (Signup, Login, etc.)
├── models/             # Mongoose schemas (User, Notes, etc.)
├── routes/             # Express routing system (user_route.js)
├── middleware/         # Token validations & security checks
├── Dockerfile          # Configuration for containerizing the Node app
├── docker-compose.yml  # Multi-container orchestrator (App + DB)
├── .dockerignore       # Optimizes build context (ignores node_modules, .env)
└── server.js           # Main entry point of our backend server