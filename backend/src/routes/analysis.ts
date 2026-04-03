import express, { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Create analysis
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { strengths, gaps, recommendations, overallScore } = req.body;

    const analysis = await prisma.analysis.create({
      data: {
        userId: req.userId!,
        strengths: typeof strengths === 'string' ? strengths : JSON.stringify(strengths || []),
        gaps: typeof gaps === 'string' ? gaps : JSON.stringify(gaps || []),
        recommendations: typeof recommendations === 'string' ? recommendations : JSON.stringify(recommendations || []),
        overallScore,
      },
    });

    res.status(201).json(analysis);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create analysis' });
  }
});

// Get latest analysis
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const analysis = await prisma.analysis.findFirst({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' },
    });

    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analysis' });
  }
});

export default router;
