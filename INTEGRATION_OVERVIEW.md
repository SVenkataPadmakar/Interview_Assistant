# 🔧 PlaceAI Canva Integration - Technical Overview

**Complete documentation of Canva API integration with frontend-backend architecture.**

---

## 📑 Table of Contents

1. [System Architecture](#system-architecture)
2. [Frontend Integration](#frontend-integration)
3. [Backend Implementation](#backend-implementation)
4. [Database Schema](#database-schema)
5. [API Endpoints](#api-endpoints)
6. [Authentication Flow](#authentication-flow)
7. [Error Handling](#error-handling)
8. [Deployment Checklist](#deployment-checklist)

---

## 🏗️ System Architecture

### High-Level Flow

```
┌──────────────────────────────────────────────────────────────┐
│                    USER BROWSER                              │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │           React Application (Localhost:8081)           │ │
│  │  ┌──────────────────────────────────────────────────┐  │ │
│  │  │  Resume Builder Component                        │  │ │
│  │  │  ├── Tab: Built-in Templates                    │  │ │
│  │  │  ├── Tab: Canva Templates (NEW)                │  │ │
│  │  │  │   ├── Fetch Templates                        │  │ │
│  │  │  │   ├── Search Templates                       │  │ │
│  │  │  │   ├── Display Grid                           │  │ │
│  │  │  │   └── Use Template Button                    │  │ │
│  │  │  └── Preview Section                            │  │ │
│  │  └──────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────┬────────────────────────────────────────────────┘
               │ HTTP/REST with JWT Token
               ↓
┌──────────────────────────────────────────────────────────────┐
│                EXPRESS BACKEND SERVER                         │
│                   (Localhost:3000)                            │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │           API Route Handler/Router                     │ │
│  │  ├── Authentication Middleware (JWT)                 │ │
│  │  └── Canva Route (/api/canva/*)                      │ │
│  │      ├── GET /templates                              │ │
│  │      ├── GET /templates/:templateId                  │ │
│  │      ├── GET /search?q=query                         │ │
│  │      ├── POST /designs/create                        │ │
│  │      └── POST /designs/:designId/export              │ │
│  └────────────────────────────────────────────────────────┘ │
│                         ↓                                     │
│  ┌────────────────────────────────────────────────────────┐ │
│  │         Canva Service Layer                            │ │
│  │  (Encapsulates all Canva API calls)                   │ │
│  │                                                        │ │
│  │  getResumeTemplates(token, limit, offset)   ──┐      │ │
│  │  getTemplateDetails(token, templateId)      ──┤      │ │
│  │  searchTemplates(token, query)              ──┤      │ │
│  │  createDesignFromTemplate(...)              ──┼──→ Canva API
│  │  getDesignDetails(token, designId)          ──┤   Requests
│  │  exportDesign(token, designId, format)      ──┘      │ │
│  └────────────────────────────────────────────────────────┘ │
│                         ↓                                     │
│  ┌────────────────────────────────────────────────────────┐ │
│  │       Database Access (Prisma ORM)                     │ │
│  │  ├── Save design metadata                            │ │
│  │  ├── Link to user account                            │ │
│  │  └── Track usage/analytics                           │ │
│  └────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
               ↓ PostgreSQL Query
┌──────────────────────────────────────────────────────────────┐
│            PostgreSQL DATABASE                               │
│            (Localhost:5432)                                  │
│                                                               │
│  ├── User Table (via JWT)                                   │
│  ├── Resume Table                                           │
│  ├── Design Metadata (Canva integration)                    │
│  └── Usage Analytics                                        │
└──────────────────────────────────────────────────────────────┘
```

### Data Flow for Resume Template Creation

```
1. User selects "Use Template"
   ↓
2. Frontend calls: canvaAPI.createDesign(templateId, resumeId)
   ↓
3. Frontend sends: POST /api/canva/designs/create
   + Headers: Authorization: Bearer JWT_TOKEN
   + Body: { templateId, resumeId }
   ↓
4. Backend middleware validates JWT token
   ↓
5. Backend calls Canva Service: createDesignFromTemplate()
   ↓
6. Service makes API call to Canva with:
   + API Key authentication
   + Template ID
   + User metadata
   ↓
7. Canva responds with:
   + Design ID
   + Edit URL
   + Preview URL
   ↓
8. Backend stores in database:
   + Links design to user & resume
   + Records timestamp & format
   ↓
9. Backend responds to frontend with design details
   ↓
10. Frontend opens Canva editor URL in new tab
    ↓
11. User edits, downloads resume
```

---

## 🎨 Frontend Integration

### 1. Resume Builder Component

**Location:** `src/pages/dashboard/ResumeBuilder.tsx`

**Key Features:**
- Dual template system (built-in + Canva)
- Tab-based UI switching
- Async template loading
- Error handling & loading states

**Component State:**
```typescript
const [activeTab, setActiveTab] = useState('built-in')
const [canvaTemplates, setCanvaTemplates] = useState<CanvaTemplate[]>([])
const [isLoadingCanva, setIsLoadingCanva] = useState(false)
const [canvaError, setCanvaError] = useState<string | null>(null)
```

**Key Functions:**
```typescript
// Fetch templates from backend when tab changes
async function fetchCanvaTemplates() {
  setIsLoadingCanva(true)
  try {
    const templates = await canvaAPI.getTemplates()
    setCanvaTemplates(templates)
  } catch (error) {
    setCanvaError('Failed to load Canva templates')
  } finally {
    setIsLoadingCanva(false)
  }
}

// Use template - creates design and opens in Canva
async function useCanvaTemplate(templateId: string) {
  const design = await canvaAPI.createDesign(templateId, currentResumeId)
  window.open(design.editUrl, '_blank')
}
```

### 2. API Client

**Location:** `src/lib/api.ts`

**Canva Methods:**
```typescript
export const canvaAPI = {
  // Get all resume templates
  getTemplates: async () =>
    apiCall('GET', '/api/canva/templates'),
  
  // Get specific template details
  getTemplateDetails: async (templateId: string) =>
    apiCall('GET', `/api/canva/templates/${templateId}`),
  
  // Search templates by query
  searchTemplates: async (query: string) =>
    apiCall('GET', `/api/canva/search?q=${query}`),
  
  // Create design from template
  createDesign: async (templateId: string, resumeId: string) =>
    apiCall('POST', '/api/canva/designs/create', {
      templateId,
      resumeId,
    }),
  
  // Get design details
  getDesignDetails: async (designId: string) =>
    apiCall('GET', `/api/canva/designs/${designId}`),
  
  // Export design as PDF/PNG/JPG
  exportDesign: async (designId: string, format: 'pdf' | 'png' | 'jpg') =>
    apiCall('POST', `/api/canva/designs/${designId}/export`, {
      format,
    }),
}
```

### 3. UI Components

**Templates Tab:**
```tsx
{activeTab === 'canva' && (
  <div className="space-y-4">
    {isLoadingCanva ? (
      <div>Loading Canva templates...</div>
    ) : canvaError ? (
      <div>Error: {canvaError}</div>
    ) : canvaTemplates.length > 0 ? (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {canvaTemplates.map(template => (
          <div key={template.id} className="border rounded-lg p-4">
            {template.thumbnailUrl && (
              <img src={template.thumbnailUrl} alt={template.name} />
            )}
            <h3>{template.name}</h3>
            <button onClick={() => useCanvaTemplate(template.id)}>
              Use Template
            </button>
          </div>
        ))}
      </div>
    ) : (
      <div>No templates available. Configure Canva API key.</div>
    )}
  </div>
)}
```

---

## 🔙 Backend Implementation

### 1. Express Server Structure

**Location:** `backend/src/index.ts`

```typescript
import express from 'express'
import cors from 'cors'
import { authMiddleware } from './middleware/auth'
import canvaRoutes from './routes/canva'

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Auth routes (public)
app.use('/api/auth', authRoutes)

// Protected routes (require JWT)
app.use('/api/canva', authMiddleware, canvaRoutes)
app.use('/api/resume', authMiddleware, resumeRoutes)
app.use('/api/interview', authMiddleware, interviewRoutes)

// Start server
app.listen(3000, () => {
  console.log('✓ Server running on http://localhost:3000')
})
```

### 2. Canva Routes

**Location:** `backend/src/routes/canva.ts`

```typescript
import express from 'express'
import { canvaService } from '../services/canva'

const router = express.Router()

// Get all resume templates
router.get('/templates', async (req, res) => {
  const { limit = '10', offset = '0' } = req.query
  const templates = await canvaService.getResumeTemplates(
    req.user.token,
    parseInt(limit as string),
    parseInt(offset as string)
  )
  res.json(templates)
})

// Get specific template details
router.get('/templates/:templateId', async (req, res) => {
  const template = await canvaService.getTemplateDetails(
    req.user.token,
    req.params.templateId
  )
  res.json(template)
})

// Search templates
router.get('/search', async (req, res) => {
  const { q } = req.query
  const results = await canvaService.searchTemplates(
    req.user.token,
    q as string
  )
  res.json(results)
})

// Create design from template
router.post('/designs/create', async (req, res) => {
  const { templateId, resumeId } = req.body
  const design = await canvaService.createDesignFromTemplate(
    req.user.token,
    templateId,
    resumeId
  )
  
  // Save to database
  await prisma.resume.update({
    where: { id: resumeId },
    data: { canvaDesignId: design.id }
  })
  
  res.json(design)
})

// Export design
router.post('/designs/:designId/export', async (req, res) => {
  const { format } = req.body
  const file = await canvaService.exportDesign(
    req.user.token,
    req.params.designId,
    format
  )
  res.json({ downloadUrl: file.url })
})

export default router
```

### 3. Canva Service Layer

**Location:** `backend/src/services/canva.ts`

```typescript
import axios from 'axios'

export class CanvaService {
  private apiKey = process.env.CANVA_API_KEY
  private apiSecret = process.env.CANVA_API_SECRET
  private baseUrl = 'https://api.canva.com/rest/v1'

  // Get all resume templates
  async getResumeTemplates(
    token: string,
    limit: number = 10,
    offset: number = 0
  ) {
    const response = await axios.get(
      `${this.baseUrl}/templates`,
      {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'X-Canva-API-Version': '2024-01',
        },
        params: {
          query: 'resume',
          limit,
          offset,
        },
      }
    )
    return response.data.templates
  }

  // Get template details
  async getTemplateDetails(token: string, templateId: string) {
    const response = await axios.get(
      `${this.baseUrl}/templates/${templateId}`,
      {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      }
    )
    return response.data
  }

  // Search templates
  async searchTemplates(token: string, query: string) {
    const response = await axios.get(
      `${this.baseUrl}/templates/search`,
      {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
        params: { query },
      }
    )
    return response.data.templates
  }

  // Create design from template
  async createDesignFromTemplate(
    token: string,
    templateId: string,
    resumeId: string
  ) {
    const response = await axios.post(
      `${this.baseUrl}/designs`,
      {
        template_id: templateId,
        title: `Resume - ${new Date().toISOString()}`,
      },
      {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      }
    )
    return {
      id: response.data.design.id,
      editUrl: response.data.design.links.edit_url,
      previewUrl: response.data.design.links.preview_url,
    }
  }

  // Get design details
  async getDesignDetails(token: string, designId: string) {
    const response = await axios.get(
      `${this.baseUrl}/designs/${designId}`,
      {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      }
    )
    return response.data.design
  }

  // Export design
  async exportDesign(
    token: string,
    designId: string,
    format: 'pdf' | 'png' | 'jpg'
  ) {
    const response = await axios.post(
      `${this.baseUrl}/designs/${designId}/export`,
      { file_type: format.toUpperCase() },
      {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      }
    )
    return {
      id: response.data.export_id,
      url: response.data.download_url,
    }
  }
}

export const canvaService = new CanvaService()
```

### 4. Authentication Middleware

**Location:** `backend/src/middleware/auth.ts`

```typescript
import jwt from 'jsonwebtoken'
import { Request, Response, NextFunction } from 'express'

export async function authMiddleware(
  req: Request & { user?: any },
  res: Response,
  next: NextFunction
) {
  const token = req.headers.authorization?.replace('Bearer ', '')
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret')
    req.user = decoded
    next()
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' })
  }
}
```

---

## 🗄️ Database Schema

### Resume Table with Canva Integration

```prisma
model Resume {
  id                String     @id @default(cuid())
  userId            String
  user              User       @relation(fields: [userId], references: [id])
  
  // Content
  title             String
  content           String
  atsScore          Float?
  
  // Canva Integration (NEW)
  canvaDesignId     String?      // Link to Canva design
  canvaTemplateId   String?      // Which template was used
  canvaEditUrl      String?      // Direct edit link
  canvaExportFormat String?      // pdf, png, jpg
  
  // Metadata
  createdAt         DateTime   @default(now())
  updatedAt         DateTime   @updatedAt
}
```

### Migrations

Run:
```bash
npm run prisma:migrate -- --name add_canva_fields
```

---

## 🔌 API Endpoints

### Canva Endpoints (All Protected with JWT)

| Method | Endpoint | Purpose | Query/Body |
|--------|----------|---------|-----------|
| GET | `/api/canva/templates` | List all templates | `limit`, `offset` |
| GET | `/api/canva/templates/:id` | Get template details | - |
| GET | `/api/canva/search` | Search templates | `q` (query) |
| POST | `/api/canva/designs/create` | Create design | `templateId`, `resumeId` |
| GET | `/api/canva/designs/:id` | Get design details | - |
| POST | `/api/canva/designs/:id/export` | Export design | `format` (pdf/png/jpg) |

### Request Example

```bash
# Set token
TOKEN="your_jwt_token"

# Get templates
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:3000/api/canva/templates?limit=20

# Create design
curl -X POST -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"templateId":"resume-001","resumeId":"res-123"}' \
  http://localhost:3000/api/canva/designs/create

# Export design
curl -X POST -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"format":"pdf"}' \
  http://localhost:3000/api/canva/designs/design-456/export
```

---

## 🔐 Authentication Flow

```
1. User logs in
   ↓
2. Backend validates credentials
   ↓
3. Backend generates JWT token (expires in 24h)
   ↓
4. Frontend stores token in localStorage/sessionStorage
   ↓
5. Every API request includes: Authorization: Bearer TOKEN
   ↓
6. Backend middleware validates token
   ↓
7. If valid: Request proceeds
   ↓
8. If invalid: Returns 401 Unauthorized
```

### JWT Payload

```json
{
  "sub": "user-123",
  "email": "user@example.com",
  "iat": 1234567890,
  "exp": 1234654290
}
```

---

## ⚠️ Error Handling

### Frontend Error Handling

```typescript
try {
  const templates = await canvaAPI.getTemplates()
} catch (error) {
  if (error.response?.status === 401) {
    // Token expired - redirect to login
    navigate('/login')
  } else if (error.response?.status === 404) {
    // Template not found
    setError('Template not found')
  } else {
    // Generic error
    setError('Failed to load templates')
  }
}
```

### Backend Error Responses

```json
// 401 Unauthorized
{ "error": "Invalid token" }

// 404 Not Found
{ "error": "Template not found" }

// 400 Bad Request
{ "error": "Missing templateId" }

// 500 Server Error
{ "error": "Failed to create design" }
```

---

## 📋 Deployment Checklist

### Pre-Deployment

- [ ] Database URL configured in `.env`
- [ ] Canva API key obtained and stored
- [ ] JWT secret configured
- [ ] CORS origins whitelist updated
- [ ] Build succeeds: `npm run build`
- [ ] Tests pass: `npm run test`
- [ ] All API endpoints tested

### Deployment Steps

1. **Build Frontend**
   ```bash
   npm run build
   # Creates dist/ folder
   ```

2. **Build Backend**
   ```bash
   cd backend
   npm run build
   # Creates dist/ folder
   ```

3. **Deploy to Hosting**
   - Frontend → Vercel/Netlify/AWS S3
   - Backend → Heroku/Render/AWS ECS/Dockerfile
   - Database → AWS RDS/Azure Database/Heroku PostgreSQL

4. **Configure Environment**
   - Set DATABASE_URL on hosting
   - Set CANVA_API_KEY on hosting
   - Set JWT_SECRET on hosting
   - Update CORS origins

5. **Run Migrations**
   ```bash
   npm run prisma:migrate:prod
   ```

6. **Health Check**
   ```bash
   curl https://api.example.com/health
   ```

---

## 🚀 Performance Optimization

### Caching Templates

```typescript
const templateCache = new Map()
const CACHE_TTL = 60 * 60 * 1000 // 1 hour

async function getResumeTemplates() {
  if (templateCache.has('resume-templates')) {
    return templateCache.get('resume-templates')
  }
  
  const templates = await canvaService.getResumeTemplates()
  templateCache.set('resume-templates', templates)
  
  // Clear cache after TTL
  setTimeout(() => templateCache.delete('resume-templates'), CACHE_TTL)
  
  return templates
}
```

### Database Indexing

```prisma
model Resume {
  // ... fields
  userId  String
  
  @@index([userId])  // For fast user lookups
  @@index([canvaDesignId])  // For design lookups
}
```

---

## 📊 Monitoring & Analytics

### Track Template Usage

```typescript
// In canva.ts route
const usage = await prisma.resume.findMany({
  where: {
    canvaTemplateId: { not: null }
  }
})

console.log(`Templates used: ${usage.length}`)
```

### Error Logging

```typescript
try {
  await canvaService.createDesignFromTemplate(...)
} catch (error) {
  logger.error({
    service: 'canva',
    action: 'createDesign',
    error: error.message,
    userId: req.user.id,
  })
}
```

---

## 📚 References

- **Canva API**: https://www.canva.com/developers/docs/api/
- **Express.js**: https://expressjs.com/
- **Prisma**: https://www.prisma.io/docs/
- **JWT**: https://jwt.io/
- **React**: https://react.dev/

---

**Last Updated:** 2024
**Status:** Production Ready ✅
