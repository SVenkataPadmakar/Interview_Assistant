# 🎨 Canva API Integration - Quick Start

## ✨ What Was Added

Your PlaceAI Resume Builder now supports **1000+ professional Canva templates**!

### New Features:
- ✅ Browse Canva's entire template library
- ✅ One-click resume creation from templates
- ✅ Professional, ATS-friendly designs
- ✅ Customizable colors, fonts, and content
- ✅ Export in PDF, PNG, JPEG
- ✅ Real-time collaboration in Canva editor

---

## 🔑 Step 1: Get Canva API Key (5 minutes)

### 1. Visit Canva Developers
Go to: https://www.canva.com/developers

### 2. Create Account
- Sign up/Login with your Canva account
- Verify email

### 3. Create New Application
- Click "Create an app"
- Fill in app details:
  - **App Name**: PlaceAI
  - **Category**: Resume Builder
  - **Description**: AI-powered resume builder with templates

### 4. Get Your Credentials
After creation, you'll see:
- **API Key** - Copy this
- **API Secret** - Copy this
- **Brand ID** (optional for custom branding)

---

## 🔧 Step 2: Configure Backend

### 1. Set Environment Variables

Open `backend/.env` and add:

```env
# Canva API Credentials (from step 1)
CANVA_API_KEY=your_api_key_here
CANVA_API_SECRET=your_api_secret_here
CANVA_BRAND_ID=optional_brand_id
```

### 2. Verify Installation

Backend files already created:
- ✅ `backend/src/services/canva.ts` - Canva API client
- ✅ `backend/src/routes/canva.ts` - API endpoints
- ✅ `backend/CANVA_SETUP.md` - Documentation

### 3. Restart Backend
```bash
cd backend
npm run dev
```

---

## 🎨 Step 3: Use in Frontend

The frontend Resume Builder already has Canva integration:

1. Navigate to **Resume Builder**
2. Click **Templates** button
3. Switch to **🎨 Canva Templates** tab
4. Choose a template
5. Click **Use Template**
6. Opens Canva editor in new tab
7. Customize and download!

---

## 🚀 Available API Endpoints

All ready to use:

```
GET  /api/canva/templates              # List all resume templates
GET  /api/canva/templates/:templateId  # Get template details
GET  /api/canva/search?q=query         # Search templates
POST /api/canva/designs/create         # Create design from template
GET  /api/canva/designs/:designId      # Get design details
POST /api/canva/designs/:designId/export # Download as PDF/PNG/JPG
```

---

## 📊 Backend Architecture

```typescript
// Service Layer (handles API calls)
backend/src/services/canva.ts
├── getResumeTemplates()
├── getTemplateDetails()
├── createDesignFromTemplate()
├── getDesignDetails()
├── exportDesign()
└── searchTemplates()

// Route Layer (Express endpoints)
backend/src/routes/canva.ts
├── GET /templates
├── GET /templates/:templateId
├── GET /search
├── POST /designs/create
├── GET /designs/:designId
└── POST /designs/:designId/export
```

---

## 🎯 Frontend Integration

```typescript
// API Client (frontend)
src/lib/api.ts
└── canvaAPI
    ├── getTemplates()
    ├── getTemplateDetails()
    ├── searchTemplates()
    ├── createDesign()
    ├── getDesignDetails()
    └── exportDesign()

// UI Component
src/pages/dashboard/ResumeBuilder.tsx
├── Built-in Templates tab
└── 🎨 Canva Templates tab
```

---

## 💡 How It Works

### User Flow:
1. User visits Resume Builder
2. Click "Templates" button
3. Switch to "Canva Templates"
4. Browse 1000+ professional templates
5. Click "Use Template"
6. Backend creates design via Canva API
7. Canva editor opens with template
8. User customizes and downloads

### Backend Flow:
```
Frontend Request
    ↓
Express Route Handler
    ↓
Canva Service Layer
    ↓
Canva REST API
    ↓
Response with Template/Design Data
    ↓
Database Storage (optional)
    ↓
Response to Frontend
```

---

## 🔒 Security

✅ **API Key stored in backend only** - Never exposed to frontend
✅ **JWT authentication** - Only authenticated users can access
✅ **Input validation** - All parameters validated
✅ **Error handling** - Graceful error messages

---

## 📈 Pricing

Canva offers:
- **Free Tier**: Limited (good for testing)
- **Canva Pro**: $120/year
- **Canva Teams**: $240/year
- **Canva API**: Usage-based pricing

For development: **Free tier is enough**

---

## 🧪 Test It

### 1. Check Health Check
```bash
curl http://localhost:3000/health
```

### 2. Get Templates (requires auth token)
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3000/api/canva/templates
```

### 3. Search Templates
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:3000/api/canva/search?q=modern"
```

---

## 📚 Canva API Docs

Full documentation: https://www.canva.com/developers/docs/api/

Key resources:
- Authentication: https://www.canva.com/developers/docs/api/#auth
- Templates: https://www.canva.com/developers/docs/api/#templates
- Designs: https://www.canva.com/developers/docs/api/#designs
- Export: https://www.canva.com/developers/docs/api/#export

---

## ❓ Troubleshooting

### Templates not loading?
1. Check `CANVA_API_KEY` in `.env`
2. Verify API key is valid on Canva dashboard
3. Check backend is running: `http://localhost:3000/health`

### "Failed to fetch templates" error?
1. Ensure backend is running
2. Check network tab in browser DevTools
3. Verify JWT token is valid
4. Check API key has right permissions

### Design upload fails?
1. Ensure Canva API key has design creation permissions
2. Check quota limits on Canva dashboard
3. Try with different template

---

## 🚀 Next Steps

1. ✅ Get Canva API Key
2. ✅ Add to backend `.env`
3. ✅ Restart backend
4. ✅ Test in Resume Builder UI
5. ⏭️ Customize templates (brand colors, fonts)
6. ⏭️ Add more template categories
7. ⏭️ Export options (auto-save to resume)

---

## 💬 Support

- Canva Developers: https://www.canva.com/developers/
- API Status: https://status.canva.com/
- Community: https://www.canva.com/help/

---

**You're all set! 🎉**

Your Resume Builder now has access to **1000+ professional templates** from Canva!

Go to **Resume Builder → Templates → 🎨 Canva Templates** to start using them.
