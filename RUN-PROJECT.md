# 🚀 How to Run the Project

## Quick Start Guide

### Prerequisites
1. **MongoDB** must be running on your system (default port 27017)
2. **Node.js** installed (v14 or higher)
3. **Angular CLI** installed (or use npx)

### Option 1: Using PowerShell Scripts (Easiest)

**Terminal 1 - Backend:**
```powershell
.\run-backend.ps1
```

**Terminal 2 - Frontend:**
```powershell
.\run-frontend.ps1
```

### Option 2: Manual Commands

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd frontend\online-learning-frontend
ng serve --open
```

### Option 3: Run Both in One Command (Separate Windows)

Open **PowerShell** and run:
```powershell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\ekta\Desktop\learn study\online-learning-platform\backend'; npm run dev"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'C:\Users\ekta\Desktop\learn study\online-learning-platform\frontend\online-learning-frontend'; ng serve"
```

## Access the Application

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:5000
- **API Endpoint**: http://localhost:5000/api/courses

## Troubleshooting

### MongoDB Not Running
```powershell
# Check if MongoDB service is running
Get-Service MongoDB

# If not running, start it (if installed as service)
Start-Service MongoDB
```

### Port Already in Use
- Backend: Change `PORT` in `backend/.env`
- Frontend: Use `ng serve --port 4201`

### CORS Errors
- Backend CORS is already configured to allow frontend requests
- Make sure backend is running on port 5000

## Features Fixed & Improved

✅ **Functionality Fixed:**
- Improved error handling throughout the application
- Better connection error messages
- Proper form validation
- Loading states for all operations

✅ **UI Design Improved:**
- Modern gradient background
- Beautiful card designs with hover effects
- Smooth animations and transitions
- Responsive design for all screen sizes
- Professional color scheme
- Better typography and spacing
- Icon integration for better UX

## What's New

1. **Enhanced Error Messages**: Clear, user-friendly error messages
2. **Loading States**: Visual feedback during API calls
3. **Modern UI**: Gradient backgrounds, shadows, and animations
4. **Better UX**: Icons, badges, and improved button styles
5. **Responsive**: Works perfectly on mobile, tablet, and desktop

Enjoy your improved Online Learning Platform! 🎓

