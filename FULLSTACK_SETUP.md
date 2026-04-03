# PlaceAI - Full Stack Setup Guide

## 📁 Project Structure

```
career-compass-ai-main/
├── src/                 # React Frontend
│   ├── components/
│   ├── pages/
│   ├── lib/
│   │   └── api.ts      # Backend API client
│   └── main.tsx
├── backend/            # Express Backend (NEW)
│   ├── src/
│   │   ├── index.ts    # Express server
│   │   ├── routes/     # API endpoints
│   │   └── middleware/
│   ├── prisma/
│   │   └── schema.prisma # Database schema
│   └── package.json
└── package.json        # Frontend dependencies
```

## 🚀 Quick Start

### 1️⃣ Setup Frontend
```bash
cd career-compass-ai-main
npm install
npm run dev
# Frontend: http://localhost:5173
```

### 2️⃣ Setup Backend (New Terminal)
```bash
cd career-compass-ai-main/backend
npm install
```

### 3️⃣ Setup Database

**Option A: Docker (Recommended)**
```bash
docker run --name placeai-postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=placeai_db \
  -p 5432:5432 \
  -d postgres:15
```

**Option B: Local PostgreSQL**
```bash
createdb placeai_db
```

### 4️⃣ Configure Backend
```bash
cd backend

# Create .env file
cp .env.example .env

# Update DATABASE_URL in .env:
# DATABASE_URL="postgresql://postgres:password@localhost:5432/placeai_db"
```

### 5️⃣ Run Prisma Migrations
```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

### 6️⃣ Start Backend Server
```bash
npm run dev
# Backend: http://localhost:3000
# Health Check: http://localhost:3000/health
```

## 📊 Architecture

### Frontend (React + TypeScript)
- UI Components (shadcn/ui)
- State Management (React hooks)
- API Client (lib/api.ts)
- Calls backend endpoints

### Backend (Express + Prisma)
- REST API endpoints
- Database ORM (Prisma)
- Authentication (JWT)
- Password hashing (bcryptjs)

### Database (PostgreSQL)
- Users, Resumes, Interviews
- Feedback, Progress, Analysis
- Type-safe with Prisma

## 🔌 API Integration

All API calls are centralized in `src/lib/api.ts`:

```typescript
// Example: Create Resume
import { resumeAPI } from '@/lib/api';

const resume = await resumeAPI.create({
  fullName: "John Doe",
  skills: ["React", "Node.js"),
  // ...
});
```

## 🗄️ Database Models

### User
- Email, Password, Profile info

### Resume
- Full name, Experience, Education, Skills, ATS Score

### Interview
- Questions, Responses, Score, Category, Difficulty

### Feedback
- Rating, Suggestions, Strengths, Areas to improve

### Progress
- Readiness score, Weekly stats, Milestones

### Analysis
- Strengths, Gaps, Recommendations

## 🔐 Authentication Flow

1. **Register/Login** → Backend generates JWT token
2. **Token Storage** → Saved in localStorage
3. **API Calls** → Include Authorization header
4. **Token Validation** → Backend verifies JWT

## 🌍 Environment Variables

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:3000/api
```

### Backend (.env)
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/placeai_db
JWT_SECRET=your-secret-key
PORT=3000
FRONTEND_URL=http://localhost:5173
```

## 📚 Useful Commands

```bash
# Backend
cd backend
npm run dev              # Start server
npm run prisma:studio   # Open DB GUI
npm run prisma:seed    # Seed sample data
npm run build          # Build for production

# Frontend
npm run dev            # Start dev server
npm run build          # Build for production
npm run lint           # Check code quality
npm run test           # Run tests
```

## ✅ Checklist

- [ ] PostgreSQL running
- [ ] Backend dependencies installed
- [ ] .env file configured with DATABASE_URL
- [ ] Prisma migrations run
- [ ] Database seeded
- [ ] Backend server running on :3000
- [ ] Frontend running on :5173
- [ ] Test API: http://localhost:3000/health

## 🐛 Troubleshooting

### Database connection error
```bash
# Check if PostgreSQL is running
# Update DATABASE_URL in .env
npm run prisma:migrate
```

### Port already in use
```bash
# Change PORT in backend/.env
# Or kill process on port 3000
```

### Prisma errors
```bash
npm run prisma:generate
npm run prisma:migrate
```

## 📖 Next Steps

1. ✅ Backend setup complete
2. ⏭️ Connect frontend to backend APIs
3. ⏭️ Add authentication to UI
4. ⏭️ Persist all data to database
5. ⏭️ Add real-time features

## 🎯 Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Express, TypeScript, Node.js
- **Database**: PostgreSQL, Prisma ORM
- **Auth**: JWT, bcryptjs
- **Tools**: Vite, ESLint, Vitest

## 📝 License

MIT
