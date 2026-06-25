# DishDash

DishDash is a polished full-stack dish publishing dashboard built with React, Express, MongoDB, and Socket.IO. It lets an admin view menu dishes, publish or hide them, and see live status changes instantly across connected clients.

The project is intentionally small, but it is structured like a real product submission: modular API layers, safe database seeding, optimistic UI updates, practical tests, and a responsive dark editorial interface.

## Features

- View all seeded dishes from MongoDB
- Toggle each dish between published and hidden
- Optimistic frontend updates with rollback on failure
- Socket.IO `dishUpdated` events for real-time cross-client sync
- Search by dish name and filter by status
- Summary cards for total, published, and hidden dishes
- Loading skeletons, empty state, retryable error state, and image fallback UI
- Demo endpoint for backend-triggered real-time updates in development
- Backend tests with Jest and Supertest
- Frontend tests with Vitest and Testing Library

## Tech Stack

**Frontend**

- React
- JavaScript
- Vite
- Tailwind CSS
- Axios
- Socket.IO client
- lucide-react

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- helmet
- morgan
- cors
- dotenv

## Folder Structure

```txt
dishes-dashboard/
  frontend/
  backend/
  README.md
  .gitignore
```

The backend follows `route -> controller -> service -> repository/model`. The frontend keeps API clients, hooks, feature components, shared states, and utilities separated so the dashboard stays easy to extend.

## Setup

Clone the repo, then install dependencies in both apps:

```bash
cd dishes-dashboard/backend
npm install

cd ../frontend
npm install
```

Create environment files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Make sure MongoDB is running locally at:

```txt
mongodb://127.0.0.1:27017/dishdash
```

## Environment Variables

Backend:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/dishdash
CLIENT_URL=http://localhost:5173
```

Frontend:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## Seed The Database

From `backend/`:

```bash
npm run seed
```

The seed script uses upserts by `dishId`, so it is safe to run more than once without creating duplicates.

## Run Locally

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend:

```bash
cd frontend
npm run dev
```

Open:

```txt
http://localhost:5173
```

## Real-Time Updates

When a dish is toggled:

1. The frontend immediately updates the card optimistically.
2. The backend toggles the dish in MongoDB.
3. The backend emits a Socket.IO `dishUpdated` event.
4. All connected dashboards merge the updated dish into local React state.
5. The updated card receives a short visual highlight.

Event payload:

```js
{
  dishId: "1",
  dishName: "Jeera Rice",
  imageUrl: "https://...",
  isPublished: false,
  updatedAt: "2026-06-24T12:00:00.000Z"
}
```

Development demo endpoint:

```http
PATCH /api/dev/simulate-toggle/:dishId
```

Use it from Postman, curl, or another client to demonstrate backend-triggered live updates.

## API Endpoints

```http
GET /api/health
GET /api/dishes
GET /api/dishes/summary
PATCH /api/dishes/:dishId/toggle
PATCH /api/dev/simulate-toggle/:dishId
```

All standard success responses use:

```json
{
  "success": true,
  "message": "Dishes fetched successfully",
  "data": []
}
```

Errors use:

```json
{
  "success": false,
  "message": "Dish not found"
}
```

## Testing

Backend:

```bash
cd backend
npm test
```

Frontend:

```bash
cd frontend
npm test
```

The backend tests cover listing dishes, toggling publish status, not found behavior, Socket.IO event emission, and summary counts. The frontend tests cover loading, rendering dishes, search filtering, and the empty state.

## Tradeoffs And Future Improvements

- Authentication is intentionally omitted because the assignment focuses on dish management and live updates.
- Client-side filtering is enough for the small seeded dataset; server-side pagination would be the next step for a larger menu.
- The development simulator endpoint is disabled in production.
- A future version could add audit logs, role-based access, image upload, and manual sort order.

