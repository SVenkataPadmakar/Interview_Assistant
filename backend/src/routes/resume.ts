import express, { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, AuthRequest } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Create resume
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { fullName, email, phone, summary, experience, education, skills } = req.body;

    const resume = await prisma.resume.create({
      data: {
        userId: req.userId!,
        fullName,
        email,
        phone,
        summary,
        experience: typeof experience === 'string' ? experience : JSON.stringify(experience || []),
        education: typeof education === 'string' ? education : JSON.stringify(education || []),
        skills: typeof skills === 'string' ? skills : JSON.stringify(skills || []),
      },
    });

    res.status(201).json(resume);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create resume' });
  }
});

// Get all resumes
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const resumes = await prisma.resume.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' },
    });

    res.json(resumes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch resumes' });
  }
});

// Get single resume
router.get('/:resumeId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const resume = await prisma.resume.findFirst({
      where: { id: req.params.resumeId, userId: req.userId },
    });

    if (!resume) return res.status(404).json({ error: 'Resume not found' });

    res.json(resume);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch resume' });
  }
});

// Update resume
router.put('/:resumeId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { fullName, email, phone, summary, experience, education, skills, atsScore, atsGrade } = req.body;

    const resume = await prisma.resume.updateMany({
      where: { id: req.params.resumeId, userId: req.userId },
      data: {
        fullName,
        email,
        phone,
        summary,
        experience,
        education,
        skills,
        atsScore,
        atsGrade,
      },
    });

    res.json({ message: 'Resume updated', resume });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update resume' });
  }
});

// Delete resume
router.delete('/:resumeId', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    await prisma.resume.deleteMany({
      where: { id: req.params.resumeId, userId: req.userId },
    });

    res.json({ message: 'Resume deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete resume' });
  }
});

export default router;
