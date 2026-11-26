# 🚀 Setup & Installation Guide

This guide will help you install, configure, and run ConnectAlum on your local development environment.

---

## 📋 Prerequisites

- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher
- **MongoDB**: Local MongoDB instance (`mongodb://localhost:27017`) or MongoDB Atlas Cloud connection string

---

## 🛠️ Step-by-Step Setup

### 1. Clone the Repository
```bash
git clone https://github.com/ankush850/Connect-Alum.git
cd Connect-Alum
```

### 2. Install All Dependencies
Install dependencies for root, backend, and frontend concurrently:
```bash
npm run install:all
```

### 3. Environment Variables Configuration

Create a `.env` file inside the `backend/` directory (`backend/.env`):
```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/connect-alum
JWT_SECRET=your_super_secret_jwt_key_here
```

Create a `.env` file inside the `frontend/` directory if custom backend URLs are required (`frontend/.env`):
```env
VITE_BACKEND_URL=http://localhost:4000
```

---

## 🏃 Running the Application

### Option A: Run Both Backend & Frontend Simultaneously (Recommended)
From the root directory:
```bash
npm run dev
```
- **Backend API**: Running on `http://localhost:4000`
- **Frontend SPA**: Running on `http://localhost:5173` (or Vite assigned port)

### Option B: Run Services Individually
- **Backend only**:
  ```bash
  npm run dev:backend
  ```
- **Frontend only**:
  ```bash
  npm run dev:frontend
  ```

---

## 🧪 Verification & Building

### 1. Run ESLint Code Check
```bash
npm run lint --prefix frontend
```

### 2. Build Frontend for Production
```bash
npm run build --prefix frontend
```
Production assets will be generated in `frontend/dist/`.
