# Task Rabbit - Minimal Full-Stack Starter

This is a minimal full-stack starter project (demo) created automatically.

## Structure

- backend: Node.js + Express + Mongoose + Socket.io
- frontend: Vite + React (very small demo)

## Notes

- Currency default is INR (Indian Rupee) for tasks.
- Rename the project folder or use as-is. Backend uses environment variables in `.env.example`.
- This is a starter scaffold — expand auth UI, socket chat UI, and add production hardening before use.

## To run locally

### Backend
1. cd backend
2. npm install
3. copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`
4. npm run dev

### Frontend
1. cd frontend
2. npm install
3. npm run dev



## Additional setup added

- HTTP-only cookie auth (backend sets cookie on login/register). Frontend uses `withCredentials: true` in axios.
- Dockerfiles (backend/frontend) and `docker-compose.yml` for local containerized testing (Mongo included).
- Payments route (stub) at `POST /api/payments/create-payment-intent` — replace with real Stripe integration.


## Rebuild fixes

- Frontend now uses relative API paths (so it works when served from backend). Set VITE_API_URL to override if you run dev mode.
- Socket.io client connects to same-origin by default.
- Backend will serve built frontend if `frontend/dist` exists (production).
- Backend Dockerfile now builds frontend during image build and serves it.
