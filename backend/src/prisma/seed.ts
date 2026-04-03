import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create test user
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const user = await prisma.user.upsert({
    where: { email: 'demo@placeai.com' },
    update: {},
    create: {
      email: 'demo@placeai.com',
      password: hashedPassword,
      firstName: 'Demo',
      lastName: 'User',
      phone: '+1 (555) 000-0000',
      location: 'San Francisco, CA',
      company: 'Tech Company',
      position: 'Software Engineer',
      bio: 'Passionate about coding and learning',
    },
  });

  console.log(`✅ Created user: ${user.email}`);

  // Create sample resume
  const resume = await prisma.resume.create({
    data: {
      userId: user.id,
      fullName: 'Demo User',
      email: 'demo@example.com',
      phone: '+1 (555) 000-0000',
      summary: 'Experienced Software Engineer with passion for building scalable applications.',
      experience: JSON.stringify([
        {
          company: 'Tech Company Inc',
          position: 'Senior Engineer',
          duration: '2021-Present',
          description: 'Led development of microservices serving 1M+ users',
        },
      ]),
      education: JSON.stringify([
        {
          school: 'State University',
          degree: 'B.Tech',
          field: 'Computer Science',
          year: '2021',
        },
      ]),
      skills: JSON.stringify(['JavaScript', 'React', 'Node.js', 'PostgreSQL', 'AWS']),
      atsScore: 85,
      atsGrade: 'A',
    },
  });

  console.log(`✅ Created resume: ${resume.id}`);

  // Create sample progress
  const progress = await prisma.progress.create({
    data: {
      userId: user.id,
      overallReadiness: 75,
      resumesBuilt: 2,
      interviewsDone: 5,
      questionsAnswered: 35,
      weeklyScores: JSON.stringify([
        { week: 'Week 1', score: 60, date: new Date('2026-03-26') },
        { week: 'Week 2', score: 70, date: new Date('2026-04-02') },
        { week: 'Week 3', score: 75, date: new Date('2026-04-03') },
      ]),
      milestones: JSON.stringify(['Resume Created', 'First Interview Practice', 'ATS Score Above 75']),
    },
  });

  console.log(`✅ Created progress record`);

  console.log('✨ Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
