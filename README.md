# MCQ Battle Quest

This repository contains:

- `Frontend/`: React app (Create React App)
- `Backend/`: Node/Express API + Socket.IO server + MongoDB (Mongoose)

## Prerequisites

- Node.js (LTS recommended)
- MongoDB connection string (Atlas recommended)

## Local development (Windows/macOS/Linux)

### 1) Backend

```bash
cd Backend
cp .env.example .env
npm install
npm run dev
```

Backend runs on `http://localhost:5000` by default.

### 2) Frontend

```bash
cd Frontend
cp .env.example .env
npm install
npm start
```

Frontend runs on `http://localhost:3000` by default.

## Environment variables

### Backend (`Backend/.env`)

- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: secret used to sign JWTs
- `CLIENT_ORIGIN`: comma-separated allowed origins for CORS (e.g. `http://localhost:3000`)
- `PORT`: server port (default `5000`)

### Frontend (`Frontend/.env`)

- `REACT_APP_API_URL`: base URL for REST API (default `http://localhost:5000`)
- `REACT_APP_SOCKET_URL`: base URL for Socket.IO (default same as API)

## Deployment notes (Vercel)

Vercel is a good fit for the **React frontend**.
For the backend (Express + Socket.IO + MongoDB), use a separate host that supports long-lived connections (e.g. Render/Railway/Fly.io).

When deployed:

- Set `REACT_APP_API_URL` to your backend URL
- Set `REACT_APP_SOCKET_URL` to your backend URL
- Set backend `CLIENT_ORIGIN` to your Vercel domain

