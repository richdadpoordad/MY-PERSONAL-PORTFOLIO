import type { SkillWithProjectsDTO } from '@/types/portfolio';

/**
 * Simple skill catalog organized across Frontend, Backend, Database, and Tools.
 */
const LINKED_BOTH = [
  {
    id: 'proj-agri',
    slug: 'agricultural-marketplace',
    title: 'Agricultural Marketplace',
    status: 'IN_PROGRESS' as const,
  },
  {
    id: 'proj-berry',
    slug: 'berry-delivery-system',
    title: 'Berry Delivery System',
    status: 'IN_PROGRESS' as const,
  },
];

export const SKILLS_DATA: SkillWithProjectsDTO[] = [
  // Frontend
  {
    id: 'skill-nextjs',
    name: 'Next.js',
    slug: 'nextjs',
    group: 'FRONTEND',
    iconKey: 'layers',
    displayOrder: 1,
    projects: LINKED_BOTH,
  },
  {
    id: 'skill-react',
    name: 'React',
    slug: 'react',
    group: 'FRONTEND',
    iconKey: 'code',
    displayOrder: 2,
    projects: LINKED_BOTH,
  },
  {
    id: 'skill-typescript',
    name: 'TypeScript',
    slug: 'typescript',
    group: 'FRONTEND',
    iconKey: 'file-code',
    displayOrder: 3,
    projects: LINKED_BOTH,
  },
  {
    id: 'skill-tailwind',
    name: 'Tailwind CSS',
    slug: 'tailwind-css',
    group: 'FRONTEND',
    iconKey: 'palette',
    displayOrder: 4,
    projects: LINKED_BOTH,
  },

  // Backend
  {
    id: 'skill-nodejs',
    name: 'Node.js',
    slug: 'nodejs',
    group: 'BACKEND',
    iconKey: 'server',
    displayOrder: 5,
    projects: LINKED_BOTH,
  },
  {
    id: 'skill-express',
    name: 'REST APIs',
    slug: 'rest-apis',
    group: 'BACKEND',
    iconKey: 'webhook',
    displayOrder: 6,
    projects: LINKED_BOTH,
  },

  // Database
  {
    id: 'skill-postgres',
    name: 'PostgreSQL',
    slug: 'postgresql',
    group: 'DATABASE',
    iconKey: 'database',
    displayOrder: 7,
    projects: LINKED_BOTH,
  },
  {
    id: 'skill-prisma',
    name: 'Prisma ORM',
    slug: 'prisma',
    group: 'DATABASE',
    iconKey: 'table',
    displayOrder: 8,
    projects: LINKED_BOTH,
  },

  // Tools
  {
    id: 'skill-git',
    name: 'Git & GitHub',
    slug: 'git-github',
    group: 'TOOLS',
    iconKey: 'git-branch',
    displayOrder: 9,
    projects: LINKED_BOTH,
  },
  {
    id: 'skill-vercel',
    name: 'Vercel',
    slug: 'vercel',
    group: 'TOOLS',
    iconKey: 'globe',
    displayOrder: 10,
    projects: LINKED_BOTH,
  },
  {
    id: 'skill-testing',
    name: 'Vitest',
    slug: 'vitest',
    group: 'TOOLS',
    iconKey: 'check',
    displayOrder: 11,
    projects: [
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
    ],
  },
];
