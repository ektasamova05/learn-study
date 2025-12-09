# PowerShell script to export MongoDB data to JSON file
Write-Host "`n=== Exporting MongoDB Data to JSON ===" -ForegroundColor Cyan
Write-Host "Database: online_learning_platform" -ForegroundColor Green
Write-Host "Collection: courses`n" -ForegroundColor Green

# Change to backend directory
$backendPath = Join-Path $PSScriptRoot "backend"
Set-Location $backendPath

# Run the export script
Write-Host "Running export script..." -ForegroundColor Yellow
npm run export

# Check if data directory exists and show files
$dataPath = Join-Path $backendPath "data"
if (Test-Path $dataPath) {
    Write-Host "`n=== Exported JSON Files ===" -ForegroundColor Cyan
    Get-ChildItem -Path $dataPath -Filter "*.json" | ForEach-Object {
        Write-Host "📄 $($_.Name)" -ForegroundColor Green
        Write-Host "   Location: $($_.FullName)" -ForegroundColor Gray
        Write-Host "   Size: $([math]::Round($_.Length / 1KB, 2)) KB" -ForegroundColor Gray
        Write-Host ""
    }
    
    $latestFile = Join-Path $dataPath "courses-latest.json"
    if (Test-Path $latestFile) {
        Write-Host "✅ Latest backup: courses-latest.json" -ForegroundColor Green
        Write-Host "   Full path: $latestFile`n" -ForegroundColor Gray
    }
}

Write-Host "`n💡 Tip: You can also access the JSON export via API:" -ForegroundColor Yellow
Write-Host "   GET http://localhost:5000/api/courses/export/json`n" -ForegroundColor White

