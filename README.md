# Online Learning Platform - MEAN Stack Project

A full-stack web application built with MongoDB, Express.js, Angular, and Node.js (MEAN stack) for managing online courses with CRUD operations.

## Features

- ✅ Create, Read, Update, and Delete courses
- ✅ Responsive UI with Bootstrap
- ✅ Real-time data updates
- ✅ Clean and modern design
- ✅ RESTful API backend

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally on default port 27017)
- Angular CLI (installed globally or via npx)

## Project Structure

```
online-learning-platform/
├── backend/          # Node.js + Express + MongoDB
│   ├── src/
│   │   ├── models/   # Mongoose models
│   │   └── routes/   # API routes
│   └── server.js     # Express server
└── frontend/
    └── online-learning-frontend/  # Angular application
```

## Setup Instructions

### 1. Install Backend Dependencies

```powershell
cd backend
npm install
```

### 2. Install Frontend Dependencies

```powershell
cd frontend\online-learning-frontend
npm install
```

### 3. Configure MongoDB

Make sure MongoDB is running on your system. The default connection string is:
```
mongodb://127.0.0.1:27017/online_learning_platform
```

You can modify this in `backend/.env` if needed.

## Running the Project

### Option 1: Run Both Servers (Recommended)

**Terminal 1 - Backend:**
```powershell
cd "C:\Users\ekta\Desktop\learn study\online-learning-platform\backend"
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd "C:\Users\ekta\Desktop\learn study\online-learning-platform\frontend\online-learning-frontend"
ng serve
```

### Option 2: Run from Project Root

**Backend:**
```powershell
cd backend
npm run dev
```

**Frontend (in a new terminal):**
```powershell
cd frontend\online-learning-frontend
ng serve --open
```

## Access the Application

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:5000
- **API Endpoint**: http://localhost:5000/api/courses

## API Endpoints

- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get a single course
- `POST /api/courses` - Create a new course
- `PUT /api/courses/:id` - Update a course
- `DELETE /api/courses/:id` - Delete a course

## Course Model

```javascript
{
  title: String (required),
  description: String (required),
  instructor: String (required),
  category: String (required),
  level: 'Beginner' | 'Intermediate' | 'Advanced',
  duration: Number (required, minimum: 1)
}
```

## Technologies Used

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: Angular 18, Bootstrap 5, TypeScript
- **Development**: Nodemon, Angular CLI

## Troubleshooting

1. **MongoDB Connection Error**: Ensure MongoDB is running
   ```powershell
   # Check if MongoDB is running
   Get-Service MongoDB
   ```

2. **Port Already in Use**: Change ports in `.env` (backend) or `angular.json` (frontend)

3. **CORS Issues**: Backend CORS is already configured to allow frontend requests

## Development Commands

**Backend:**
- `npm start` - Run production server
- `npm run dev` - Run development server with nodemon

**Frontend:**
- `ng serve` - Start development server
- `ng build` - Build for production
- `ng test` - Run unit tests

## License

ISC

