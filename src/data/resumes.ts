export interface PublicResumeVersion {
  slug: 'software-engineer' | 'fullstack-developer';
  title: string;
  targetRole: string;
  updatedAt: string;
  pdfFileName: string;
  downloadUrl: string;
  previewSummary: string;
  highlights: string[];
}

/**
 * Simple resume version definitions.
 * Put matching PDF files inside `public/resumes/` to serve your own custom PDF layout directly.
 */
export const RESUME_VERSIONS_DATA: PublicResumeVersion[] = [
  {
    slug: 'software-engineer',
    title: 'Software Engineer Resume',
    targetRole: 'Software Engineering Internships & New-Grad SWE Roles',
    updatedAt: 'December 2026',
    pdfFileName: 'melese-muche-software-engineer.pdf',
    downloadUrl: '/api/resumes/software-engineer',
    previewSummary:
      'Focused on Software Engineering fundamentals, data structures, algorithms, clean TypeScript/Next.js code, and tested web systems.',
    highlights: [
      'B.S. Software Engineering — Wachemo University (2019 – 2023, GPA: 3.5 / 4.0)',
      'Projects: Berry Delivery System & Agricultural Marketplace',
      'Core Skills: TypeScript, React, Next.js, Node.js, PostgreSQL, Git',
    ],
  },
  {
    slug: 'fullstack-developer',
    title: 'Fullstack Developer Resume',
    targetRole: 'Fullstack Developer & Web Engineering Roles',
    updatedAt: 'December 2026',
    pdfFileName: 'melese-muche-fullstack-developer.pdf',
    downloadUrl: '/api/resumes/fullstack-developer',
    previewSummary:
      'Focused on end-to-end Next.js (App Router), responsive accessible UI with Tailwind CSS & Motion, REST APIs, and relational schemas.',
    highlights: [
      'Frontend: Next.js, React, TypeScript, Tailwind CSS, Motion',
      'Backend & Data: Node.js, REST APIs, PostgreSQL, Prisma ORM',
      'Deployment & QA: Vercel, Vitest, ESLint, WCAG accessibility focus',
    ],
  },
];
