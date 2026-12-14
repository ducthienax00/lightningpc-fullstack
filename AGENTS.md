# AGENTS.md — LightningPC Workspace Guide

Workspace instructions for AI coding assistants working on **LightningPC** (PC Builder & E-commerce Fullstack TypeScript project).

## 1. Architecture & Locations

- **Frontend (`frontend/src/`):** React 19, TypeScript, Vite, React Router DOM v7, Axios, Context API, Vanilla CSS (`styles/main.css`, `styles/responsive.css`, `styles/auth-admin.css`).
  - `pages/` — `HomePage`, `PCPage`, `LaptopPage`, `ComponentsPage`, `ProductDetailPage`, `BuilderPage`, `CartPage`, `LoginPage`, `RegisterPage`, `AdminPage`
  - `context/`, `hooks/`, `services/`, `components/`, `types/`
- **Backend (`backend/src/`):** Node.js, Express 5, TypeScript, MongoDB (Mongoose), JWT, bcryptjs.
  - `models/` — `User.ts`, `Product.ts`, `Component.ts`
  - `routes/` — `authRoutes.ts`, `productRoutes.ts`, `builderRoutes.ts`
  - `controllers/`, `middlewares/`, `config/`, `seeder.ts`
- **Root:** `docker-compose.yml` (MongoDB container), `LightningPC_Postman_Collection.json`.

## 2. Domain Routing Matrix

| Module | Focus | When to use |
| :--- | :--- | :--- |
| **PC Builder** | Component selection, compatibility & total price calculation | Editing `BuilderPage.tsx`, `builderRoutes.ts`, or `Component.ts` |
| **Product Catalog** | PC, Laptop & Component listing, filtering, detail view | Editing `PCPage.tsx`, `LaptopPage.tsx`, `ComponentsPage.tsx`, `ProductDetailPage.tsx`, `productRoutes.ts` |
| **Auth & Admin** | JWT login/register, role-based access (`user` / `admin`), CRUD | Editing `authController.ts`, `authRoutes.ts`, `AdminPage.tsx`, or auth middlewares |
| **Cart** | Add/remove items, quantity updates, order summary | Editing `CartPage.tsx` or cart context |

## 3. Common Commands

```bash
# Start MongoDB
docker-compose up -d

# Backend (port 5000)
cd backend && npm run dev
cd backend && npm run data:import   # Seed sample data

# Frontend (port 5173)
cd frontend && npm run dev
```

## 4. Code & Business Guidelines

1. **TypeScript First:** Keep types explicit across both `frontend/` and `backend/`; avoid `any` unless strictly necessary.
2. **PC Hardware Compatibility Rules:** When modifying PC Builder logic, validate CPU socket vs. Mainboard socket, RAM generation (DDR4/DDR5), and total wattage (TDP) for PSU recommendations.
3. **Currency & Formatting:** Format all prices in VND consistently.
4. **Styling & Responsiveness:** Reuse existing CSS variables and classes in `frontend/src/styles/` rather than adding inline styles; ensure tables and builder lists remain responsive on mobile.
5. **Security:** Never commit `.env` files or hardcode `JWT_SECRET` / `MONGO_URI`.
