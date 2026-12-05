import type { CertificateDTO, ExperienceDTO, ProfileDTO } from '@/types/portfolio';

/**
 * Edit this file to update your public profile, education, experience, and goals.
 * Do not add private details such as home address or national ID numbers.
 */
export const PROFILE_DATA: ProfileDTO = {
  fullName: 'Melese Muche',
  title: 'Software Engineer · Fullstack Developer',
  valueStatement:
    'I build reliable fullstack web applications with Next.js, TypeScript, and modern web tooling—targeting Software Engineering jobs and internships at Google and leading engineering teams.',
  bioParagraphs: [
    'I hold a Bachelor of Science in Software Engineering from Wachemo University (2019 – 2023) and focus on fullstack web engineering with Next.js (App Router), TypeScript, Tailwind CSS, Node.js, and relational databases.',
    'My portfolio highlights projects I am actively developing and documenting, including Agricultural Marketplace and Berry Delivery System.',
    'My goal is to join Google or another high-impact engineering organization as a Software Engineer or SWE Intern, learning from world-class engineers and contributing to dependable software.',
  ],
  careerGoals: [
    'Join Google or another global technology company as a Software Engineering Intern or Software Engineer.',
    'Strengthen production experience in scalable frontend/fullstack architecture, accessibility, and automated testing.',
    'Ship well-documented, real-world web systems with clear code structure and reliable user workflows.',
  ],
  location: 'Ethiopia',
  openToWork: true,
  availabilityTxt: 'Open to Software Engineering Internships & Full-Time Roles',
  email: 'melesemuche70@gmail.com',
  phone: null,
  githubUrl: 'https://github.com/richdadpoordad',
  linkedinUrl: null, // [Placeholder: Add your LinkedIn profile URL]
  youtubeUrl: 'https://www.youtube.com/@Moneyspeaks12',
  avatarUrl: '/images/profile.jpg',
  resumeUrl: '/resume',
};

export const EXPERIENCES_DATA: ExperienceDTO[] = [
  {
    id: 'exp-education-wachemo',
    role: 'Bachelor of Science in Software Engineering',
    company: 'Wachemo University',
    location: 'Ethiopia',
    periodLabel: '2019 – 2023',
    description:
      'Undergraduate Software Engineering degree covering software engineering principles, algorithms and data structures, database systems, and web development.',
    highlights: [
      'Software Engineering & System Design Fundamentals',
      'Database Systems & Relational Modeling',
      'Web Application Development',
    ],
    tags: ['Software Engineering', 'Algorithms', 'Databases', 'Web Development'],
    isEducation: true,
    gpa: '3.5 / 4.0',
    displayOrder: 1,
  },
  {
    id: 'exp-portfolio-projects',
    role: 'Fullstack Software Engineering Projects',
    company: '[Add Company / Internship / Freelance Role Placeholder]',
    location: 'Ethiopia',
    periodLabel: '[Dates placeholder]',
    description:
      'Building personal fullstack applications including Berry Delivery System and Agricultural Marketplace while applying for Software Engineering roles and internships.',
    highlights: [
      'Berry Delivery System (github.com/richdadpoordad/delivery-system)',
      'Agricultural Marketplace ([Add project milestones / internship highlights placeholder])',
    ],
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    isEducation: false,
    gpa: null,
    displayOrder: 2,
  },
];

export const CERTIFICATES_DATA: CertificateDTO[] = [
  {
    id: 'cert-fcc-rwd',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    issuedYear: 2023,
    category: 'Frontend',
    credentialUrl: null, // [Placeholder: Add certificate verification URL]
  },
  {
    id: 'cert-fcc-js',
    title: 'JavaScript Algorithms & Data Structures',
    issuer: 'freeCodeCamp',
    issuedYear: 2023,
    category: 'Algorithms',
    credentialUrl: null,
  },
  {
    id: 'cert-fcc-data',
    title: 'Data Analysis & Visualization',
    issuer: 'freeCodeCamp',
    issuedYear: 2023,
    category: 'Data',
    credentialUrl: null,
  },
  {
    id: 'cert-udacity-fe',
    title: 'Front End Web Development',
    issuer: 'Udacity',
    issuedYear: 2022,
    category: 'Frontend',
    credentialUrl: null,
  },
  {
    id: 'cert-eshie',
    title: 'Eshie Program Graduate',
    issuer: 'Eshie Ethiopia',
    issuedYear: 2022,
    category: 'Engineering',
    credentialUrl: null,
  },
  {
    id: 'cert-google-android',
    title: 'Android Development Basics',
    issuer: 'Google Developers',
    issuedYear: 2022,
    category: 'Mobile',
    credentialUrl: null,
  },
];
