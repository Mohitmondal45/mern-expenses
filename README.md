# Mern Expenses

Expense tracking app built with React, Express, and MongoDB.

## Local development

1. Install dependencies with `npm ci` in both `backend` and `frontend`.
2. Copy `backend/.env.example` to `backend/.env` and set a private `JWT_SECRET`.
3. Start MongoDB locally, then run `npm start` from `backend`.
4. Run `npm run dev` from `frontend`.

The frontend uses `http://localhost:8000` for the API unless `VITE_API_URL` is set.

## Deploy on Render

Connect this repository to Render as a Blueprint using `render.yaml`. During setup, provide the MongoDB Atlas connection string as `MONGODB_URI`. Render generates `JWT_SECRET` and configures the frontend/API URLs. Keep all secrets in Render's environment settings, never in Git.
