# PowerShell script to start the full MEAN stack project
# Run this in VS Code terminal or PowerShell

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "  Online Learning Platform - MEAN Stack" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

Write-Host "Starting Backend Server..." -ForegroundColor Yellow
Write-Host "Terminal 1: Backend will run here`n" -ForegroundColor Gray

# Start backend in current terminal
Set-Location backend
npm run dev

