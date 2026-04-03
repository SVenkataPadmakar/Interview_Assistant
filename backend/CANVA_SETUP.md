# Canva API Integration Setup

## 🎨 Getting Canva API Key

### Step 1: Create Canva Developer Account
1. Go to https://www.canva.com/developers
2. Sign up for a developer account
3. Create a new app/project

### Step 2: Get API Credentials
1. Go to Developer Dashboard
2. Create a new API key
3. Copy the **API Key** and **API Secret**
4. Note your **Brand Kit ID** (optional, for custom branding)

### Step 3: Add to Backend .env
```
CANVA_API_KEY=your_api_key_here
CANVA_API_SECRET=your_api_secret_here
CANVA_BRAND_ID=your_brand_id_here (optional)
```

## 📚 Canva API Endpoints Used

### Templates
- `GET /v1/templates` - List available templates
- `GET /v1/templates/{template_id}` - Get template details
- `POST /v1/designs/create_from_template` - Create design from template

### Design Management
- `GET /v1/designs/{design_id}` - Get design details
- `POST /v1/designs/{design_id}/export` - Export design (PDF, PNG, etc.)

## 🔧 Implementation

### Backend Route
- `GET /api/canva/templates` - List resume templates
- `GET /api/canva/templates/:templateId` - Get template details
- `POST /api/canva/designs/create` - Create design from template

### Frontend Integration
- Display available templates
- Allow users to customize and download
- One-click resume creation from template

## 💰 Pricing

Canva offers:
- **Free Tier**: Limited API calls
- **Pro**: $120/year - More templates and API quota
- **Enterprise**: Custom pricing for large-scale apps

## 📖 Canva API Documentation
https://www.canva.com/developers/docs/api/

## ✨ Features

✅ Browse 1000+ resume templates
✅ Customize colors and fonts
✅ Download in multiple formats (PDF, PNG, JPEG)
✅ One-click apply to profile
✅ Real-time collaboration

## 🔑 API Key Management

**Store securely in backend .env only - NEVER expose in frontend**

```typescript
// Backend only
const canvaApiKey = process.env.CANVA_API_KEY;
const canvaApiSecret = process.env.CANVA_API_SECRET;
```
