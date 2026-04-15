# Task Manager API (MVC + JWT + Mongoose)

## Features

- User registration and login
- JWT-based authentication
- Protected task routes with middleware
- Create, read, update, delete tasks
- Mark tasks as `pending` or `completed`

## Tech Stack

- Node.js + Express
- MongoDB + Mongoose
- JWT + bcryptjs
- MVC pattern

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Update environment variables in `.env` if needed.
3. Start server:
   ```bash
   npm start
   ```

## Environment Variables

- `PORT=5000`
- `MONGO_URI=mongodb://127.0.0.1:27017/task_manager`
- `JWT_SECRET=dev_secret_change_me`

## API Routes

Base URL: `http://localhost:5000`

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Tasks (Protected)

Use header: `Authorization: Bearer <token>`

- `POST /api/tasks` - create task
- `GET /api/tasks` - list all tasks for logged-in user
- `GET /api/tasks/:id` - get one task
- `PUT /api/tasks/:id` - update task
- `DELETE /api/tasks/:id` - delete task
- `PATCH /api/tasks/:id/status` - update status to `pending` or `completed`

## Sample JSON

### Register

```json
{
  "name": "Mayur",
  "email": "mayur@example.com",
  "password": "123456"
}
```

### Login

```json
{
  "email": "mayur@example.com",
  "password": "123456"
}
```

### Create Task

```json
{
  "title": "Finish assignment",
  "description": "Build MVC API",
  "dueDate": "2026-04-20T10:00:00.000Z"
}
```

### Update Task Status

```json
{
  "status": "completed"
}
```
