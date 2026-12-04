import { PrismaClient } from '@prisma/client';
import {
  DEFAULT_CERTIFICATES,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
} from '../src/lib/data/default-portfolio';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding portfolio database...');

  await prisma.profile.upsert({
    where: { id: 'primary' },
    update: {
      fullName: DEFAULT_PROFILE.fullName,
      title: DEFAULT_PROFILE.title,
      valueStatement: DEFAULT_PROFILE.valueStatement,
      bio: { paragraphs: DEFAULT_PROFILE.bioParagraphs },
      careerGoals: { items: DEFAULT_PROFILE.careerGoals },
      location: DEFAULT_PROFILE.location,
      openToWork: DEFAULT_PROFILE.openToWork,
      availabilityTxt: DEFAULT_PROFILE.availabilityTxt,
      email: DEFAULT_PROFILE.email,
      phone: DEFAULT_PROFILE.phone,
      githubUrl: DEFAULT_PROFILE.githubUrl,
      linkedinUrl: DEFAULT_PROFILE.linkedinUrl,
      youtubeUrl: DEFAULT_PROFILE.youtubeUrl,
      avatarUrl: DEFAULT_PROFILE.avatarUrl,
      resumeUrl: DEFAULT_PROFILE.resumeUrl,
    },
    create: {
      id: 'primary',
      fullName: DEFAULT_PROFILE.fullName,
      title: DEFAULT_PROFILE.title,
      valueStatement: DEFAULT_PROFILE.valueStatement,
      bio: { paragraphs: DEFAULT_PROFILE.bioParagraphs },
      careerGoals: { items: DEFAULT_PROFILE.careerGoals },
      location: DEFAULT_PROFILE.location,
      openToWork: DEFAULT_PROFILE.openToWork,
      availabilityTxt: DEFAULT_PROFILE.availabilityTxt,
      email: DEFAULT_PROFILE.email,
      phone: DEFAULT_PROFILE.phone,
      githubUrl: DEFAULT_PROFILE.githubUrl,
      linkedinUrl: DEFAULT_PROFILE.linkedinUrl,
      youtubeUrl: DEFAULT_PROFILE.youtubeUrl,
      avatarUrl: DEFAULT_PROFILE.avatarUrl,
      resumeUrl: DEFAULT_PROFILE.resumeUrl,
    },
  });

  const skillIdBySlug = new Map<string, string>();
  for (const skill of DEFAULT_SKILLS) {
    const saved = await prisma.skill.upsert({
      where: { slug: skill.slug },
      update: {
        name: skill.name,
        group: skill.group,
        iconKey: skill.iconKey,
        displayOrder: skill.displayOrder,
      },
      create: {
        name: skill.name,
        slug: skill.slug,
        group: skill.group,
        iconKey: skill.iconKey,
        displayOrder: skill.displayOrder,
      },
    });
    skillIdBySlug.set(saved.slug, saved.id);
  }

  for (const project of DEFAULT_PROJECTS) {
    const savedProject = await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        title: project.title,
        summary: project.summary,
        category: project.category,
        status: project.status,
        featured: project.featured,
        displayOrder: project.displayOrder,
        repoUrl: project.repoUrl,
        demoUrl: project.demoUrl,
        coverImageUrl: project.coverImageUrl,
        screenshots: project.screenshots,
        problem: project.problem,
        myRole: project.myRole,
        architectureMd: project.architectureMd,
        features: project.features,
        databaseDesign: project.databaseDesign,
        challenges: project.challenges,
        solutions: project.solutions,
        results: project.results,
      },
      create: {
        slug: project.slug,
        title: project.title,
        summary: project.summary,
        category: project.category,
        status: project.status,
        featured: project.featured,
        displayOrder: project.displayOrder,
        repoUrl: project.repoUrl,
        demoUrl: project.demoUrl,
        coverImageUrl: project.coverImageUrl,
        screenshots: project.screenshots,
        problem: project.problem,
        myRole: project.myRole,
        architectureMd: project.architectureMd,
        features: project.features,
        databaseDesign: project.databaseDesign,
        challenges: project.challenges,
        solutions: project.solutions,
        results: project.results,
      },
    });

    await prisma.projectSkill.deleteMany({ where: { projectId: savedProject.id } });
    for (const s of project.skills) {
      const skillId = skillIdBySlug.get(s.slug);
      if (skillId) {
        await prisma.projectSkill.create({
          data: { projectId: savedProject.id, skillId },
        });
      }
    }
  }

  await prisma.experience.deleteMany();
  for (const exp of DEFAULT_EXPERIENCES) {
    await prisma.experience.create({
      data: {
        role: exp.role,
        company: exp.company,
        location: exp.location,
        periodLabel: exp.periodLabel,
        startDate: new Date(exp.isEducation ? '2019-09-01' : '2022-01-01'),
        description: exp.description,
        highlights: exp.highlights,
        tags: exp.tags,
        isEducation: exp.isEducation,
        gpa: exp.gpa,
        displayOrder: exp.displayOrder,
      },
    });
  }

  await prisma.certificate.deleteMany();
  for (const [idx, cert] of DEFAULT_CERTIFICATES.entries()) {
    await prisma.certificate.create({
      data: {
        title: cert.title,
        issuer: cert.issuer,
        issuedYear: cert.issuedYear,
        category: cert.category,
        credentialUrl: cert.credentialUrl,
        displayOrder: idx + 1,
      },
    });
  }

  console.log('Seed completed cleanly.');
}

main()
  .catch((error) => {
    console.error('Seed error:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
