# PlaceAI Backend

Modern backend API for PlaceAI (Career Compass) with PostgreSQL and Prisma ORM.

## 🚀 Setup Instructions

### 1. Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup PostgreSQL Database

**Option A: Local PostgreSQL**
```bash
# Create database
createdb placeai_db

# Copy .env.example to .env and update DATABASE_URL
cp .env.example .env
```

**Option B: Docker (Recommended)**
```bash
docker run --name placeai-postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=placeai_db \
  -p 5432:5432 \
  -d postgres:15

# Update .env
DATABASE_URL="postgresql://postgres:password@localhost:5432/placeai_db"
```

### 4. Setup Prisma
```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# (Optional) Seed database
npm run prisma:seed
```

### 5. Start Backend Server
```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm run build
npm start
```

Server will run on: **http://localhost:3000**

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Resume
- `POST /api/resume` - Create resume
- `GET /api/resume` - Get all resumes
- `GET /api/resume/:resumeId` - Get single resume
- `PUT /api/resume/:resumeId` - Update resume
- `DELETE /api/resume/:resumeId` - Delete resume

### Interview
- `POST /api/interview` - Create interview
- `GET /api/interview` - Get all interviews
- `GET /api/interview/:interviewId` - Get single interview

### Feedback
- `POST /api/feedback` - Create feedback
- `GET /api/feedback` - Get all feedback

### Progress
- `GET /api/progress` - Get user progress
- `PUT /api/progress` - Update progress

### Analysis
- `POST /api/analysis` - Create analysis
- `GET /api/analysis` - Get latest analysis

## 🗄️ Database Schema

### User
- id, email, password, firstName, lastName, phone, location, company, position, bio, avatar

### Resume
- userId, fullName, email, phone, summary, experience[], education[], skills[], atsScore, atsGrade

### Interview
- userId, questions[], responses[], overallScore, category, difficulty, duration

### Feedback
- userId, interviewId, rating, suggestions[], strengths[], areasToImprove[]

### Progress
- userId, overallReadiness, resumesBuilt, interviewsDone, questionsAnswered, weeklyScores[], milestones[]

### Analysis
- userId, strengths[], gaps[], recommendations[], overallScore

## 🛠️ Technologies

- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Prisma** - ORM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin support

## 📝 Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost:5432/placeai_db
JWT_SECRET=your-secret-key
JWT_EXPIRY=7d
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## 🐛 Troubleshooting

### Database connection error
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env
- Run migrations: `npm run prisma:migrate`

### Port already in use
- Change PORT in .env
- Or kill process: `lsof -i :3000` and `kill -9 <PID>`

## 📚 Prisma Commands

```bash
# Generate Prisma Client
npm run prisma:generate

# Create migration
npm run prisma:migrate

# Open Prisma Studio (DB GUI)
npm run prisma:studio

# Seed database
npm run prisma:seed

# Reset database
npx prisma db push --reset
```

## 🚀 Deployment

Ready for production on:
- AWS EC2 / RDS
- Heroku
- Railway
- Render
- Vercel (serverless)

## 📄 License

MIT
