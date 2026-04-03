import express, { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Create feedback
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { interviewId, rating, suggestions, strengths, areasToImprove } = req.body;

    const feedback = await prisma.feedback.create({
      data: {
        userId: req.userId!,
        interviewId,
        rating,
        suggestions: typeof suggestions === 'string' ? suggestions : JSON.stringify(suggestions || []),
        strengths: typeof strengths === 'string' ? strengths : JSON.stringify(strengths || []),
        areasToImprove: typeof areasToImprove === 'string' ? areasToImprove : JSON.stringify(areasToImprove || []),
      },
    });

    res.status(201).json(feedback);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create feedback' });
  }
});

// Get all feedback for user
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const feedback = await prisma.feedback.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' },
      include: { interview: true },
    });

    res.json(feedback);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch feedback' });
  }
});

export default router;
