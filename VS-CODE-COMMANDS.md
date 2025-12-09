# 🚀 VS Code PowerShell Commands - Run Full Project

## Quick Start Commands

### Option 1: Run Both Servers in Separate VS Code Terminals

**Terminal 1 - Backend (Open new terminal in VS Code):**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend (Open another terminal in VS Code):**
```powershell
cd frontend\online-learning-frontend
ng serve --open
```

---

### Option 2: Use PowerShell Scripts

**Terminal 1 - Backend:**
```powershell
.\run-backend.ps1
```

**Terminal 2 - Frontend:**
```powershell
.\run-frontend.ps1
```

---

### Option 3: One-Line Commands

**Terminal 1 - Backend:**
```powershell
cd backend; npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd frontend\online-learning-frontend; ng serve --open
```

---

## 📋 Step-by-Step for VS Code

1. **Open VS Code** in the project folder:
   ```
   code "C:\Users\ekta\Desktop\learn study\online-learning-platform"
   ```

2. **Open Terminal 1** (Ctrl + ` or Terminal → New Terminal):
   ```powershell
   cd backend
   npm run dev
   ```

3. **Open Terminal 2** (Terminal → New Terminal):
   ```powershell
   cd frontend\online-learning-frontend
   ng serve --open
   ```

4. **Wait for both servers to start:**
   - Backend: `http://localhost:5000`
   - Frontend: `http://localhost:4200` (opens automatically)

---

## ✅ Verify Servers Are Running

**Check Backend:**
```powershell
Invoke-WebRequest -Uri http://localhost:5000 -UseBasicParsing
```

**Check Frontend:**
```powershell
Invoke-WebRequest -Uri http://localhost:4200 -UseBasicParsing
```

---

## 🛑 Stop Servers

Press `Ctrl + C` in each terminal to stop the servers.

---

## 📝 Important Notes

- **MongoDB must be running** before starting the backend
- Backend runs on port **5000**
- Frontend runs on port **4200**
- Both terminals will show live logs and auto-reload on file changes

---

## 🔧 Troubleshooting

**Port already in use:**
```powershell
# Kill process on port 5000 (Backend)
Get-NetTCPConnection -LocalPort 5000 | Select-Object -ExpandProperty OwningProcess | Stop-Process -Force

# Kill process on port 4200 (Frontend)
Get-NetTCPConnection -LocalPort 4200 | Select-Object -ExpandProperty OwningProcess | Stop-Process -Force
```

**MongoDB not running:**
```powershell
# Check MongoDB service
Get-Service MongoDB

# Start MongoDB (if installed as service)
Start-Service MongoDB
```

