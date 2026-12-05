import { isDatabaseConfigured, prisma } from '@/lib/db';
import {
  DEFAULT_CERTIFICATES,
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
  DEFAULT_TESTIMONIALS,
} from '@/lib/data/default-portfolio';
import type {
  CertificateDTO,
  ExperienceDTO,
  ProfileDTO,
  ProjectDTO,
  SkillWithProjectsDTO,
  TestimonialDTO,
} from '@/types/portfolio';

export async function getProfile(): Promise<ProfileDTO> {
  if (!isDatabaseConfigured) return DEFAULT_PROFILE;

  try {
    const profile = await prisma.profile.findUnique({ where: { id: 'primary' } });
    if (!profile) return DEFAULT_PROFILE;

    const bioObj = (profile.bio ?? {}) as { paragraphs?: string[] };
    const goalsObj = (profile.careerGoals ?? {}) as { items?: string[] };

    return {
      fullName: profile.fullName,
      title: profile.title,
      valueStatement: profile.valueStatement,
      bioParagraphs:
        Array.isArray(bioObj.paragraphs) && bioObj.paragraphs.length > 0
          ? bioObj.paragraphs
          : DEFAULT_PROFILE.bioParagraphs,
      careerGoals:
        Array.isArray(goalsObj.items) && goalsObj.items.length > 0
          ? goalsObj.items
          : DEFAULT_PROFILE.careerGoals,
      location: profile.location,
      openToWork: profile.openToWork,
      availabilityTxt: profile.availabilityTxt,
      email: profile.email,
      phone: profile.phone,
      githubUrl: profile.githubUrl,
      linkedinUrl: profile.linkedinUrl,
      youtubeUrl: profile.youtubeUrl,
      avatarUrl: profile.avatarUrl ?? DEFAULT_PROFILE.avatarUrl,
      resumeUrl: profile.resumeUrl ?? DEFAULT_PROFILE.resumeUrl,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export async function getProjects(): Promise<ProjectDTO[]> {
  if (!isDatabaseConfigured) return DEFAULT_PROJECTS;

  try {
    const rows = await prisma.project.findMany({
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'desc' }],
      include: {
        skills: {
          include: { skill: true },
        },
      },
    });

    if (rows.length === 0) return DEFAULT_PROJECTS;

    return rows.map((row) => {
      const fallbackMatch = DEFAULT_PROJECTS.find((p) => p.slug === row.slug);
      return {
        id: row.id,
        slug: row.slug,
        title: row.title,
        summary: row.summary,
        category: row.category,
        status: row.status,
        featured: row.featured,
        displayOrder: row.displayOrder,
        repoUrl: row.repoUrl,
        demoUrl: row.demoUrl,
        coverImageUrl: row.coverImageUrl,
        screenshots: row.screenshots,
        problem: row.problem,
        myRole: row.myRole,
        architectureMd: row.architectureMd,
        architectureNodes: fallbackMatch?.architectureNodes,
        features: row.features,
        databaseDesign: row.databaseDesign,
        security: fallbackMatch?.security ?? null,
        challenges: row.challenges,
        solutions: row.solutions,
        results: row.results,
        skills: row.skills.map((ps) => ({
          id: ps.skill.id,
          name: ps.skill.name,
          slug: ps.skill.slug,
          group: ps.skill.group,
          iconKey: ps.skill.iconKey,
        })),
      };
    });
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectDTO | null> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function getSkillsWithProjects(): Promise<SkillWithProjectsDTO[]> {
  if (!isDatabaseConfigured) return DEFAULT_SKILLS;

  try {
    const rows = await prisma.skill.findMany({
      orderBy: [{ displayOrder: 'asc' }, { name: 'asc' }],
      include: {
        projects: {
          include: {
            project: {
              select: { id: true, slug: true, title: true, status: true },
            },
          },
        },
      },
    });

    if (rows.length === 0) return DEFAULT_SKILLS;

    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      group: row.group,
      iconKey: row.iconKey,
      displayOrder: row.displayOrder,
      projects: row.projects.map((p) => p.project),
    }));
  } catch {
    return DEFAULT_SKILLS;
  }
}

export async function getExperiences(): Promise<ExperienceDTO[]> {
  if (!isDatabaseConfigured) return DEFAULT_EXPERIENCES;

  try {
    const rows = await prisma.experience.findMany({
      orderBy: [{ displayOrder: 'asc' }, { startDate: 'desc' }],
    });

    if (rows.length === 0) return DEFAULT_EXPERIENCES;

    return rows.map((row) => ({
      id: row.id,
      role: row.role,
      company: row.company,
      location: row.location,
      periodLabel: row.periodLabel,
      description: row.description,
      highlights: row.highlights,
      tags: row.tags,
      isEducation: row.isEducation,
      gpa: row.gpa,
      displayOrder: row.displayOrder,
    }));
  } catch {
    return DEFAULT_EXPERIENCES;
  }
}

export async function getCertificates(): Promise<CertificateDTO[]> {
  if (!isDatabaseConfigured) return DEFAULT_CERTIFICATES;

  try {
    const rows = await prisma.certificate.findMany({
      orderBy: [{ issuedYear: 'desc' }, { displayOrder: 'asc' }],
    });

    if (rows.length === 0) return DEFAULT_CERTIFICATES;

    return rows.map((row) => ({
      id: row.id,
      title: row.title,
      issuer: row.issuer,
      issuedYear: row.issuedYear,
      category: row.category,
      credentialUrl: row.credentialUrl,
    }));
  } catch {
    return DEFAULT_CERTIFICATES;
  }
}

export async function getPublishedTestimonials(): Promise<TestimonialDTO[]> {
  if (!isDatabaseConfigured) return DEFAULT_TESTIMONIALS;

  try {
    const rows = await prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' },
    });

    return rows.map((row) => ({
      id: row.id,
      authorName: row.authorName,
      authorRole: row.authorRole,
      company: row.company,
      quote: row.quote,
    }));
  } catch {
    return DEFAULT_TESTIMONIALS;
  }
}
