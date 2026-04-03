import express, { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Get or create progress
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    let progress = await prisma.progress.findUnique({
      where: { userId: req.userId },
    });

    if (!progress) {
      progress = await prisma.progress.create({
        data: { userId: req.userId! },
      });
    }

    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

// Update progress
router.put('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { overallReadiness, resumesBuilt, interviewsDone, questionsAnswered, weeklyScores, milestones } = req.body;

    const progress = await prisma.progress.update({
      where: { userId: req.userId },
      data: {
        overallReadiness,
        resumesBuilt,
        interviewsDone,
        questionsAnswered,
        weeklyScores: typeof weeklyScores === 'string' ? weeklyScores : JSON.stringify(weeklyScores || []),
        milestones: typeof milestones === 'string' ? milestones : JSON.stringify(milestones || []),
      },
    });

    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update progress' });
  }
});

export default router;
