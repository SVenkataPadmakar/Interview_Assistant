import express, { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Create interview
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { questions, responses, overallScore, category, difficulty, duration } = req.body;

    const interview = await prisma.interview.create({
      data: {
        userId: req.userId!,
        questions: typeof questions === 'string' ? questions : JSON.stringify(questions || []),
        responses: typeof responses === 'string' ? responses : JSON.stringify(responses || []),
        overallScore,
        category,
        difficulty,
        duration,
      },
    });

    res.status(201).json(interview);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create interview record' });
  }
});

// Get all interviews
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const interviews = await prisma.interview.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' },
      include: { feedback: true },
    });

    res.json(interviews);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch interviews' });
  }
});

// Get single interview
router.get('/:interviewId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const interview = await prisma.interview.findFirst({
      where: { id: req.params.interviewId, userId: req.userId },
      include: { feedback: true },
    });

    if (!interview) return res.status(404).json({ error: 'Interview not found' });

    res.json(interview);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch interview' });
  }
});

export default router;
