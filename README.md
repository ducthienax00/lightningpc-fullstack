# ⚡ LightningPC — Fullstack E-Commerce & PC Builder Platform

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)

A full-stack e-commerce web application for PCs, laptops, and hardware components, featuring an interactive **Custom PC Builder** and a role-based **Admin Dashboard**.

🔗 **Live Demo:** [https://lightningpc.vercel.app](https://lightningpc.vercel.app) | **API:** [https://lightningpc-api.onrender.com/api/test](https://lightningpc-api.onrender.com/api/test)

## 📸 Screenshots

| Home Page |
| :---: |
| ![Home Page](./screenshots/home.jpg) |

| Custom PC Builder | Login Page |
| :---: | :---: |
| ![PC Builder](./screenshots/pc-builder.jpg) | ![Login Page](./screenshots/login.png) |

## ✨ Key Features & Technical Highlights

- **Interactive PC Builder:** Step-by-step component selection (CPU, Motherboard, RAM, GPU, SSD, PSU, Case) with real-time total price calculation and hardware compatibility validation (socket, RAM type, PSU wattage).
- **E-Commerce Storefront & Cart:** Category filtering, detailed technical specs view, persistent shopping cart via Context API, and Dark/Light theme switching.
- **Authentication & RBAC:** Secure user registration/login with JWT and `bcryptjs` password hashing, enforcing role-based access control (`user` vs. `admin`).
- **Admin Inventory Management:** Full CRUD operations for products and PC components.
- **AI-Assisted Workflow (`AGENTS.md`):** Configured repository-level agent instructions to standardize architecture, coding conventions, and hardware compatibility rules.

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite, React Router DOM v7, Axios, Context API, Vanilla CSS.
- **Backend:** Node.js, Express 5, TypeScript, MongoDB (Mongoose), JWT, `bcryptjs`.
- **DevOps & Tools:** Docker Compose (MongoDB container), Postman (`LightningPC_Postman_Collection.json`).

## 📂 Project Structure

```text
├── backend/                # REST API (Express 5 + TypeScript + MongoDB)
│   ├── src/
│   │   ├── config/         # Database connection
│   │   ├── controllers/    # Route handlers & business logic
│   │   ├── middlewares/    # JWT authentication & role guards
│   │   ├── models/         # Mongoose schemas (User, Product, Component)
│   │   ├── routes/         # API endpoints (auth, products, builder)
│   │   └── seeder.ts       # Sample data seeder script
├── frontend/               # Client UI (React 19 + TypeScript + Vite)
│   └── src/
│       ├── components/     # Reusable UI components
│       ├── context/        # Global state (Auth, Cart, Theme)
│       ├── pages/          # Application pages (Home, Builder, Cart, Admin...)
│       └── services/       # Axios API service layer
├── AGENTS.md               # AI coding assistant workspace guidelines
└── docker-compose.yml      # MongoDB Docker setup
```

## 🚀 Getting Started

### 1. Start MongoDB (Docker)
```bash
docker-compose up -d
```

### 2. Run Backend
```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/lightningpc
JWT_SECRET=your_jwt_secret_key
```

Seed sample data (optional) and start the server:
```bash
npm run data:import
npm run dev
```

### 3. Run Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📮 API Testing

Import [`LightningPC_Postman_Collection.json`](./LightningPC_Postman_Collection.json) into Postman to test all REST API endpoints (`/api/auth`, `/api/products`, `/api/builder`).

## 👤 Author

- **Hoàng Đức Thiện** — [GitHub](https://github.com/ducthienax00)
