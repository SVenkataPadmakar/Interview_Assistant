# 🚀 PlaceAI - Complete Startup Commands

## Terminal 1: Start Frontend

```bash
cd "v:\GenAi Launchpad\career-compass-ai-main\career-compass-ai-main"
npm run dev
```

**Expected Output:**
```
✓ Vite v5.4.21 ready
➜ Local: http://localhost:8083/
```

---

## Terminal 2: Start Backend

```bash
cd "v:\GenAi Launchpad\career-compass-ai-main\career-compass-ai-main\backend"
npm run dev
```

**Expected Output:**
```
✅ Server running on http://localhost:3000
📊 Health check: http://localhost:3000/health
```

---

## Access Your Application

- **Frontend:** http://localhost:8083
- **Backend API:** http://localhost:3000
- **Health Check:** http://localhost:3000/health

---

## One-Time Setup (Already Done ✅)

### If you need to repeat setup:

```bash
# Navigate to backend folder
cd "v:\GenAi Launchpad\career-compass-ai-main\career-compass-ai-main\backend"

# Install dependencies (if needed)
npm install

# Generate Prisma client
npm run prisma:generate

# Create database tables
npm run prisma:migrate
```

---

## Full Fresh Start (From Scratch)

If you need to start completely fresh:

```bash
# Terminal 1: Frontend Setup
cd "v:\GenAi Launchpad\career-compass-ai-main\career-compass-ai-main"
npm install
npm run dev

# Terminal 2: Backend Setup
cd "v:\GenAi Launchpad\career-compass-ai-main\career-compass-ai-main\backend"
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

---

## Quick Command Reference

| Task | Command |
|------|---------|
| **Start Frontend** | `cd .\career-compass-ai-main && npm run dev` |
| **Start Backend** | `cd .\backend && npm run dev` |
| **Install Frontend Deps** | `npm install` |
| **Install Backend Deps** | `cd backend && npm install` |
| **Generate DB Client** | `cd backend && npm run prisma:generate` |
| **Run DB Migrations** | `cd backend && npm run prisma:migrate` |
| **View Database** | `cd backend && npm run prisma:studio` |
| **Test Backend Health** | `curl http://localhost:3000/health` |

---

## Current Status ✅

- ✅ Frontend: Ready to start on port 8083
- ✅ Backend: Ready to start on port 3000
- ✅ Database: SQLite setup complete at `backend/prisma/dev.db`
- ✅ Dependencies: All installed
- ✅ Migrations: All applied

---

## Troubleshooting

### Port Already in Use?

```bash
# Find and kill process on port 8083
netstat -ano | findstr :8083
taskkill /PID <PID> /F

# Or change port in vite.config.ts
```

### Dependencies Error?

```bash
# Clear cache and reinstall
cd frontend
npm cache clean --force
rm -r node_modules
npm install

# Same for backend
cd ../backend
npm cache clean --force
rm -r node_modules
npm install
```

### Database Error?

```bash
# Reset database
cd backend
rm -r prisma/dev.db
npm run prisma:migrate
```

---

## 📊 Project Structure

```
career-compass-ai-main/
├── src/                    → Frontend React code
├── backend/
│   ├── src/               → Backend Express code
│   ├── prisma/
│   │   ├── schema.prisma  → Database schema
│   │   └── dev.db        → SQLite database (auto-created)
│   ├── package.json       → Backend dependencies
│   └── .env              → Environment variables
├── package.json          → Frontend dependencies
└── vite.config.ts        → Frontend config (port 8083)
```

---

## ✨ Final Summary

**Just run these 2 commands in 2 separate terminals:**

```bash
# Terminal 1
cd "v:\GenAi Launchpad\career-compass-ai-main\career-compass-ai-main" && npm run dev

# Terminal 2
cd "v:\GenAi Launchpad\career-compass-ai-main\career-compass-ai-main\backend" && npm run dev
```

Then open:
- Frontend: http://localhost:8083
- Backend: http://localhost:3000

**Done! 🎉**
