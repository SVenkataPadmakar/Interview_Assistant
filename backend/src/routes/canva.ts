import express, { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth.js';
import { canvaAPI } from '../services/canva.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get resume templates from Canva
router.get('/templates', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const templates = await canvaAPI.getResumeTemplates();
    res.json(templates);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch Canva templates', details: error.message });
  }
});

// Get template details
router.get('/templates/:templateId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const template = await canvaAPI.getTemplateDetails(req.params.templateId);
    res.json(template);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch template details', details: error.message });
  }
});

// Search templates
router.get('/search', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const query = req.query.q as string || 'resume';
    const templates = await canvaAPI.searchTemplates(query);
    res.json(templates);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to search templates', details: error.message });
  }
});

// Create design from template
router.post('/designs/create', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { templateId } = req.body;

    if (!templateId) {
      return res.status(400).json({ error: 'templateId is required' });
    }

    const design: any = await canvaAPI.createDesignFromTemplate(templateId, req.userId!);

    // Save design reference to database
    await prisma.resume.create({
      data: {
        userId: req.userId!,
        fullName: 'Canva Design',
        email: '',
        summary: `Canva Design - Template: ${templateId}`,
        experience: JSON.stringify({ designId: design.id, templateId }),
        education: JSON.stringify([]),
        skills: JSON.stringify([]),
      },
    });

    res.status(201).json(design);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to create design', details: error.message });
  }
});

// Get design details
router.get('/designs/:designId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const design = await canvaAPI.getDesignDetails(req.params.designId);
    res.json(design);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to fetch design', details: error.message });
  }
});

// Export design
router.post('/designs/:designId/export', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { format = 'pdf' } = req.body;

    const exportData = await canvaAPI.exportDesign(req.params.designId, format);
    res.json(exportData);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to export design', details: error.message });
  }
});

export default router;
