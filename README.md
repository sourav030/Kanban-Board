# Assignment 3 - Interactive Kanban Board

This is a full-stack task management application with a drag-and-drop Kanban UI.
Users can create tasks, move them across columns, and persist updates to MongoDB.

## Project Structure

```
Assignment3/
|-- backend/
|   |-- server.js
|   |-- seed.js
|   |-- src/
|       |-- config/db.js
|       |-- controller/todoController.js
|       |-- model/todoModel.js
|       |-- route/todoRoute.js
|
|-- frontend/
|   |-- src/
|       |-- App.vue
|       |-- components/
|           |-- AddTask.vue
|           |-- TaskComponent.vue
|-- README.md
```

## Features

- Create new tasks with title and description.
- Drag and drop tasks between:
  - Todo
  - In Progress
  - Done
- Persist status updates in MongoDB.
- Undo last task movement using Ctrl + Z.
- Task counts update live by column.

## Tech Stack

### Frontend
- Vue 3
- Vite
- vuedraggable
- Axios
- Tailwind CSS
- vue3-toastify

### Backend
- Node.js
- Express
- MongoDB + Mongoose
- CORS
- dotenv

## Prerequisites

- Node.js (v18 or newer recommended)
- npm
- MongoDB Atlas or local MongoDB instance

## Environment Variables

Create a `.env` file in `backend/` with:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

Notes:
- `PORT` is optional; backend defaults to `4000` if not provided.
- Frontend currently calls `http://localhost:3000`, so use `PORT=3000` unless you also update frontend API URLs.

## Installation and Run

Open two terminals.

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs on:
- `http://localhost:3000` (if `PORT=3000`)
- or `http://localhost:4000` (default)

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite will show a local URL, usually:
- `http://localhost:5173`

## API Endpoints

Base URL: `/api/v1`

- `POST /api/v1/createtask`
  - Create a new task
  - Body:
    ```json
    {
      "name": "Task title",
      "description": "Task details",
      "status": "Todo"
    }
    ```

- `GET /api/v1/task`
  - Fetch all tasks

- `PATCH /api/v1/task/:id`
  - Update task status
  - Body:
    ```json
    {
      "status": "Progress"
    }
    ```

- `GET /test`
  - Health check endpoint

## Seed Sample Data

To insert sample tasks:

```bash
cd backend
node seed.js
```

This will clear existing tasks and insert sample data.

## Available Scripts

### Backend (`backend/package.json`)
- `npm run dev` - Start server with nodemon
- `npm start` - Start server with node

### Frontend (`frontend/package.json`)
- `npm run dev` - Start Vite dev server
- `npm run build` - Build production assets
- `npm run preview` - Preview production build

## Troubleshooting

- MongoDB connection error:
  - Verify `MONGO_URI` in `backend/.env`.

- Frontend cannot call backend:
  - Ensure backend is running.
  - Ensure backend port matches frontend API URL.

- CORS issues:
  - Confirm backend starts successfully and `app.use(cors())` is active.

## Future Improvements

- Centralize API base URL in frontend config.
- Add task edit and delete features.
- Add form validation and better error handling.
- Add unit/integration tests.
