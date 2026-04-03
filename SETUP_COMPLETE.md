# 🚀 Complete Setup Guide - PlaceAI with Canva Integration

## 📋 Current Status

```
✅ Frontend: Fully functional (localhost:8081)
✅ Canva Integration: UI complete, routes ready
⏳ Backend: Structure ready, needs installation
⏳ Database: Schema designed, needs setup
⏳ Canva API: Key needed
```

---

## 🎯 3-Step Setup (15 minutes total)

### STEP 1: Backend Setup (5 minutes)

#### 1.1 Install Backend Dependencies

```bash
cd backend
npm install
```

Wait for installation to complete (~2 minutes).

#### 1.2 Create Environment File

Copy `.env.example` to `.env`:

**Windows Command Prompt:**
```batch
copy .env.example .env
```

**Windows PowerShell:**
```powershell
Copy-Item ".env.example" ".env"
```

**Mac/Linux:**
```bash
cp .env.example .env
```

#### 1.3 Configure Database Connection

Open `backend/.env` and update:

**Option A: Docker (Recommended - Automatic)**

Run this first:
```bash
docker run --name placeai-postgres \
  -e POSTGRES_PASSWORD=placeai \
  -e POSTGRES_DB=placeai_db \
  -p 5432:5432 \
  -d postgres:15
```

Then in `backend/.env`:
```env
DATABASE_URL="postgresql://postgres:placeai@localhost:5432/placeai_db"
```

**Option B: Local PostgreSQL**

Install PostgreSQL locally, then update:
```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/placeai_db"
```

Create database:
```bash
createdb placeai_db
```

---

### STEP 2: Database Migrations (3 minutes)

```bash
# Navigate to backend folder (if not already there)
cd backend

# Generate Prisma client
npm run prisma:generate

# Create database tables
npm run prisma:migrate

# (Optional) Add demo data
npm run prisma:seed
```

You should see:
```
✓ Create migrations table
✓ Create User table
✓ Create Resume table
✓ Create Interview table
✓ Create Feedback table
✓ Create Progress table
✓ Create Analysis table
```

---

### STEP 3: Configure Canva (7 minutes - Optional but Recommended)

#### 3.1 Get Canva API Key

1. Go to: https://www.canva.com/developers
2. Click "Create an app"
3. Fill app details:
   - Name: `PlaceAI`
   - Category: `Resume Builder`
4. Get your **API Key** and **API Secret**

#### 3.2 Add to Backend

Open `backend/.env` and add:

```env
CANVA_API_KEY=your_api_key_here
CANVA_API_SECRET=your_api_secret_here
CANVA_BRAND_ID=
```

**That's it!** The integration is ready.

---

## ▶️ Running Everything

### 1. Start Backend (New Terminal Window)

```bash
cd backend
npm run dev
```

You should see:
```
✓ Prisma client generated
✓ Server running on http://localhost:3000
✓ Database connected
✓ Ready to accept requests
```

Test health check:
```bash
curl http://localhost:3000/health
```

Response: `{"status":"ok"}`

### 2. Start Frontend (Original Terminal)

The frontend should already be running on `http://localhost:8081`

If not:
```bash
npm run dev
```

### 3. Verify Both Running

- Frontend: http://localhost:8081 ✅
- Backend: http://localhost:3000 ✅

---

## 🎨 Using Canva Templates

Once both are running:

1. **Open frontend**: http://localhost:8081
2. **Go to**: Dashboard → Resume Builder
3. **Click**: "Templates" button
4. **Switch to**: "🎨 Canva Templates" tab
5. **Browse**: Available templates (if API key configured)
6. **Click**: "Use Template"
7. **Edit**: Opens in Canva editor
8. **Download**: Your customized resume

---

## 📊 Architecture Overview

```
┌─────────────────────────────────────────┐
│         FRONTEND (React + Vite)         │
│      localhost:8081                      │
├─────────────────────────────────────────┤
│    Resume Builder Component              │
│    (Built-in + Canva Templates)         │
├──────────────────────────────────────────┤
│          API Client (api.ts)            │
└──────────────────────────────────────────┘
                    ↓ HTTP
┌──────────────────────────────────────────┐
│      BACKEND (Express + TypeScript)     │
│      localhost:3000                      │
├──────────────────────────────────────────┤
│         Route Handlers                   │
│  ├── /auth (Login/Register)             │
│  ├── /resume (CRUD)                     │
│  ├── /canva (Templates & Designs)      │
│  ├── /interview, /feedback, etc.       │
├──────────────────────────────────────────┤
│       Service Layer                      │
│  ├── Auth Service                       │
│  ├── Resume Service                     │
│  ├── Canva Service ← API Key here      │
└──────────────────────────────────────────┘
                    ↓ SQL
┌──────────────────────────────────────────┐
│   DATABASE (PostgreSQL)                 │
│   localhost:5432                         │
├──────────────────────────────────────────┤
│  ├── User Table                         │
│  ├── Resume Table                       │
│  ├── Interview Table                    │
│  ├── Feedback Table                     │
│  ├── Progress Table                     │
│  └── Analysis Table                     │
└──────────────────────────────────────────┘
```

---

## 🧪 Testing Checklist

After starting both servers:

- [ ] Frontend loads at http://localhost:8081
- [ ] Can navigate to Dashboard → Resume Builder
- [ ] Click "Templates" button works
- [ ] "Built-in Templates" tab shows 3 templates
- [ ] "Canva Templates" tab appears
- [ ] Click "Canva Templates" fetches from backend
- [ ] Templates display (if API key configured)
- [ ] "Use Template" button works
- [ ] Opens template editor in Canva

---

## 🔍 Troubleshooting

### ❌ Backend won't start

**Error**: `Cannot find module 'express'`
```bash
# Solution: Install dependencies
cd backend && npm install
```

**Error**: `Database connection failed`
```bash
# Solution: Check DATABASE_URL in .env
# or start Docker container
docker run -d -e POSTGRES_PASSWORD=placeai \
  -p 5432:5432 postgres:15
```

### ❌ Frontend can't reach backend

**Error**: `Failed to fetch from http://localhost:3000`
```bash
# Solution: Check if backend is running
curl http://localhost:3000/health

# If not, start backend:
cd backend && npm run dev
```

### ❌ Canva templates not showing

**Error**: `Canva API error` or blank templates
```bash
# Solution: Add API key to backend/.env
CANVA_API_KEY=your_key_here

# Restart backend:
npm run dev
```

### ❌ Database migration failed

**Error**: `Migration failed: relation already exists`
```bash
# Solution: Drop and recreate database
# For Docker:
docker rm -f placeai-postgres
docker run -d -e POSTGRES_PASSWORD=placeai \
  -p 5432:5432 postgres:15

# Then run migrations again:
npm run prisma:migrate
```

---

## 📁 File Structure Reference

```
career-compass-ai-main/
├── src/                          # Frontend code
│   ├── pages/
│   │   └── dashboard/
│   │       └── ResumeBuilder.tsx # Main component with Canva
│   └── lib/
│       └── api.ts               # API client methods
│
├── backend/                      # Backend code
│   ├── src/
│   │   ├── index.ts            # Express server
│   │   ├── routes/
│   │   │   ├── auth.ts         # Auth endpoints
│   │   │   ├── canva.ts        # Canva endpoints ✨
│   │   │   ├── resume.ts       # Resume endpoints
│   │   │   └── ...             # Other endpoints
│   │   └── services/
│   │       ├── canva.ts        # Canva API client
│   │       └── ...
│   ├── prisma/
│   │   └── schema.prisma       # Database schema
│   ├── .env                    # Configuration file
│   ├── .env.example            # Template
│   └── package.json
│
├── CANVA_QUICK_START.md        # Canva setup guide ✨
├── FULLSTACK_SETUP.md          # Full-stack guide
└── README.md                   # Project overview
```

---

## 🎯 Key API Endpoints

All require JWT token from login:

```bash
# Get templates
GET http://localhost:3000/api/canva/templates

# Get template details
GET http://localhost:3000/api/canva/templates/{templateId}

# Search templates
GET http://localhost:3000/api/canva/search?q=modern

# Create design from template
POST http://localhost:3000/api/canva/designs/create
Body: { "templateId": "123", "resumeId": "456" }

# Export design
POST http://localhost:3000/api/canva/designs/{designId}/export
Body: { "format": "pdf" }
```

---

## 🚀 Next Features (When Ready)

- [ ] Save/Load designs to database
- [ ] Auto-sync resume data with Canva template
- [ ] Batch export resumes
- [ ] Template analytics (usage tracking)
- [ ] Custom brand templates
- [ ] Resume version history

---

## 📞 Getting Help

**For Canva**: https://www.canva.com/developers/docs/

**For Express**: https://expressjs.com/

**For Prisma**: https://www.prisma.io/docs/

**For React**: https://react.dev/

---

## ✅ You're Ready!

Follow these 3 steps:
1. `cd backend && npm install`
2. Set up database and environment variables
3. `npm run dev` (both frontend and backend)

Then visit http://localhost:8081 and start using Canva templates! 🎉

---

**Questions?** Check the individual setup guides:
- CANVA_SETUP.md - Canva integration details
- FULLSTACK_SETUP.md - Backend + Database setup
- README.md - Project overview
