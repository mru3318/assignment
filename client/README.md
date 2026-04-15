# Task Manager Frontend (React + Vite)

This project implements a responsive task management frontend with:

- User registration and login
- Dashboard for task CRUD
- Task status toggle (completed/pending)
- Form validation and API integration

## Pages

- `/login`
- `/register`
- `/dashboard`

Unauthenticated users are redirected to login. Authenticated users are redirected to dashboard.

## Tech Stack

- React functional components and hooks
- React Router (`react-router-dom`)
- Fetch API for backend communication

## Setup

1. Install dependencies:

   `npm install`

2. Create `.env` in the project root:

   `VITE_API_BASE_URL=http://localhost:5000/api`

3. Start development server:

   `npm run dev`

## API Contract Used by the Frontend

### Auth

- `POST /auth/register`
- `POST /auth/login`

Expected successful response shape:

```json
{
  "token": "jwt-token",
  "user": {
    "id": "123",
    "name": "Jane Doe",
    "email": "jane@example.com"
  }
}
```

### Tasks

- `GET /tasks`
- `POST /tasks`
- `PUT /tasks/:id`
- `DELETE /tasks/:id`
- `PATCH /tasks/:id/status` (fallback supported: `PATCH /tasks/:id`)

Task object fields used by UI:

```json
{
  "id": "task-id",
  "title": "Task title",
  "description": "Details",
  "status": "pending",
  "dueDate": "2026-04-16T00:00:00.000Z"
}
```

The UI also tolerates `_id` and `completed` from backend responses.
