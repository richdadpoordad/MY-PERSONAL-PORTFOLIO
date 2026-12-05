import { SKILLS_DATA } from '@/data/skills';
import type { ProjectDTO } from '@/types/portfolio';

/**
 * Simple editable project list. Replace [placeholders] only with verified project facts.
 */
export const PROJECTS_DATA: ProjectDTO[] = [
  {
    id: 'proj-agri',
    slug: 'agricultural-marketplace',
    title: 'Agricultural Marketplace',
    summary:
      'Agricultural commerce platform connecting farmers and buyers. [Add verified summary, workflow, and repository link].',
    category: 'FULLSTACK',
    status: 'IN_PROGRESS',
    featured: true,
    displayOrder: 1,
    repoUrl: null, // [Placeholder: Add Agricultural Marketplace GitHub repository URL]
    demoUrl: null, // [Placeholder: Add Agricultural Marketplace Live Demo URL]
    coverImageUrl: '/images/project-agri.jpg',
    screenshots: ['/images/project-agri.jpg'],
    problem:
      '[Problem placeholder — describe the agricultural supply, listing, or buyer-farmer coordination problem solved.]',
    myRole:
      '[My Role placeholder — summarize your exact implementation responsibilities across frontend, API, and database.]',
    architectureMd:
      '[Architecture placeholder — summarize how your frontend views, API routes, and database schema interact.]',
    architectureNodes: [
      {
        id: 'client',
        label: 'Web Frontend',
        detail: '[Frontend pages & components placeholder]',
        layer: 'client',
      },
      {
        id: 'api',
        label: 'API Layer',
        detail: '[Endpoints & validation placeholder]',
        layer: 'api',
      },
      {
        id: 'data',
        label: 'Database',
        detail: '[Tables & relations placeholder]',
        layer: 'data',
      },
    ],
    features: [
      '[Feature 1 placeholder — list verified implemented capability]',
      '[Feature 2 placeholder — list verified implemented capability]',
      '[Feature 3 placeholder — list verified implemented capability]',
    ],
    databaseDesign:
      '[Database Design placeholder — list verified entities, keys, and relations.]',
    security: null,
    challenges: '[Challenges placeholder — add a concrete engineering challenge faced.]',
    solutions: '[Solutions placeholder — explain the concrete fix implemented in code.]',
    results: '[Results placeholder — state only verified outcomes or current milestone.]',
    skills: SKILLS_DATA.filter((s) =>
      ['nextjs', 'react', 'typescript', 'tailwind-css', 'nodejs', 'postgresql', 'git-github'].includes(s.slug)
    ),
  },
  {
    id: 'proj-berry',
    slug: 'berry-delivery-system',
    title: 'Berry Delivery System',
    summary:
      'Delivery system web project (github.com/richdadpoordad/delivery-system). [Add verified feature summary and live demo link].',
    category: 'FULLSTACK',
    status: 'IN_PROGRESS',
    featured: true,
    displayOrder: 2,
    repoUrl: 'https://github.com/richdadpoordad/delivery-system',
    demoUrl: null, // [Placeholder: Add Berry Delivery System Live Demo URL]
    coverImageUrl: '/images/project-berry.jpg',
    screenshots: ['/images/project-berry.jpg'],
    problem:
      '[Problem placeholder — describe the ordering, dispatch, or delivery coordination problem documented in your repository.]',
    myRole:
      '[My Role placeholder — list the exact modules and workflows you built in github.com/richdadpoordad/delivery-system.]',
    architectureMd:
      '[Architecture placeholder — summarize the client interface, server endpoints, and data storage in the repository.]',
    architectureNodes: [
      {
        id: 'client',
        label: 'Delivery Client UI',
        detail: '[Client routes & views placeholder]',
        layer: 'client',
      },
      {
        id: 'api',
        label: 'Backend API',
        detail: '[REST endpoints & validation placeholder]',
        layer: 'api',
      },
      {
        id: 'data',
        label: 'Database',
        detail: '[Models & order states placeholder]',
        layer: 'data',
      },
    ],
    features: [
      '[Feature 1 placeholder — list verified implemented capability from delivery-system]',
      '[Feature 2 placeholder — list verified implemented capability from delivery-system]',
      '[Feature 3 placeholder — list verified implemented capability from delivery-system]',
    ],
    databaseDesign:
      '[Database Design placeholder — document verified models used in delivery-system.]',
    security: null,
    challenges: '[Challenges placeholder — describe a technical problem solved in this project.]',
    solutions: '[Solutions placeholder — explain how you fixed it in code.]',
    results:
      'Public repository available at github.com/richdadpoordad/delivery-system ([Add verified milestone]).',
    skills: SKILLS_DATA.filter((s) =>
      ['nextjs', 'react', 'typescript', 'tailwind-css', 'nodejs', 'postgresql', 'prisma', 'vitest', 'git-github'].includes(s.slug)
    ),
  },
];
