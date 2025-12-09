# PowerShell script to view MongoDB data
Write-Host "`n=== MongoDB Data Location ===" -ForegroundColor Cyan
Write-Host "Database: online_learning_platform" -ForegroundColor Green
Write-Host "Collection: courses" -ForegroundColor Green
Write-Host "Connection: mongodb://127.0.0.1:27017/online_learning_platform`n" -ForegroundColor Yellow

Write-Host "To view your data, use one of these methods:`n" -ForegroundColor Cyan

Write-Host "Method 1: MongoDB Shell (mongosh)" -ForegroundColor Yellow
Write-Host "  mongosh" -ForegroundColor White
Write-Host "  use online_learning_platform" -ForegroundColor White
Write-Host "  db.courses.find().pretty()" -ForegroundColor White
Write-Host "  db.courses.countDocuments()" -ForegroundColor White
Write-Host ""

Write-Host "Method 2: MongoDB Compass (GUI)" -ForegroundColor Yellow
Write-Host "  Connect to: mongodb://127.0.0.1:27017" -ForegroundColor White
Write-Host "  Database: online_learning_platform" -ForegroundColor White
Write-Host "  Collection: courses" -ForegroundColor White
Write-Host ""

Write-Host "Method 3: Using MongoDB Shell directly" -ForegroundColor Yellow
Write-Host "  mongosh online_learning_platform --eval 'db.courses.find().pretty()'" -ForegroundColor White
Write-Host ""

# Try to connect and show data if mongosh is available
$mongoshAvailable = Get-Command mongosh -ErrorAction SilentlyContinue
if ($mongoshAvailable) {
    Write-Host "Attempting to connect and show data..." -ForegroundColor Cyan
    try {
        mongosh online_learning_platform --quiet --eval "db.courses.find().pretty()" 2>$null
        Write-Host "`nTotal courses: " -NoNewline -ForegroundColor Green
        mongosh online_learning_platform --quiet --eval "db.courses.countDocuments()" 2>$null
    } catch {
        Write-Host "Could not connect to MongoDB. Make sure MongoDB is running." -ForegroundColor Red
    }
} else {
    Write-Host "MongoDB Shell (mongosh) not found in PATH." -ForegroundColor Yellow
    Write-Host "Install MongoDB Shell or use MongoDB Compass GUI tool." -ForegroundColor Yellow
}

