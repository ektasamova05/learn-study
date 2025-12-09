# PowerShell script to run the backend server
Write-Host "Starting Backend Server..." -ForegroundColor Green
Write-Host "Make sure MongoDB is running!" -ForegroundColor Yellow
cd backend
npm run dev

