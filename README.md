# Practice Project

A MERN-style practice project with separated `backend`, `frontend/admin`, and `frontend/user` apps.

## Backend

- `backend/index.js` - Express server with course APIs.
- `GET /api/courses` - Fetch course list.
- `POST /api/courses` - Create courses.
- `DELETE /api/courses/:id` - Delete courses.

## Admin Frontend

- `frontend/admin` - React admin dashboard.
- Add and delete courses through the backend.

## User Frontend

- `frontend/user` - React user site.
- Fetches and displays courses dynamically from the backend.

## Run Locally

1. Start backend:
   - `cd backend`
   - `npm install`
   - `npm run dev`

2. Start admin frontend:
   - `cd frontend/admin`
   - `npm install`
   - `npm run dev`

3. Start user frontend:
   - `cd frontend/user`
   - `npm install`
   - `npm run dev`
