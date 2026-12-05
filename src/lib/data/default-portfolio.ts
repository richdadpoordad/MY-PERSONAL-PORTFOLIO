import type {
  CertificateDTO,
  ExperienceDTO,
  ProfileDTO,
  ProjectDTO,
  SkillWithProjectsDTO,
  TestimonialDTO,
} from '@/types/portfolio';

export const DEFAULT_PROFILE: ProfileDTO = {
  fullName: 'Melese Muche',
  title: 'Software Engineer · Fullstack Developer',
  valueStatement:
    'I build reliable, well-structured fullstack web applications with TypeScript, Next.js, Node.js, and PostgreSQL—focused on clean architecture, clear data models, and accessible interfaces.',
  bioParagraphs: [
    'I hold a Bachelor of Science in Software Engineering from Wachemo University and specialize in fullstack web development with Next.js, TypeScript, Node.js, PostgreSQL, and Prisma.',
    'I enjoy solving practical systems problems: designing relational schemas, implementing role-based authentication and OTP workflows, and integrating reliable payment pipelines such as Chapa.',
    'My goal is to join a world-class engineering team such as Google as a Software Engineer while continuing to build dependable web products remotely.',
  ],
  careerGoals: [
    'Join a world-class engineering team (such as Google) as a Software Engineer working on scalable, high-impact products.',
    'Deepen skills in distributed systems, automated testing, and AI-powered web engineering.',
    'Deliver clean, maintainable fullstack software and APIs for remote product teams.',
  ],
  location: 'Ethiopia · Open to Remote & Relocation',
  openToWork: true,
  availabilityTxt: 'Open to Software Engineering Internships & Full-Time Roles',
  email: 'melesemuche70@gmail.com',
  phone: '+251 953 134 296',
  githubUrl: 'https://github.com/richdadpoordad',
  linkedinUrl: null, // [Placeholder: Add verified LinkedIn profile URL]
  youtubeUrl: 'https://www.youtube.com/@Moneyspeaks12',
  avatarUrl: '/images/profile.jpg',
  resumeUrl: '/cv/Melese-Muche-CV.pdf',
};

export const DEFAULT_SKILLS: SkillWithProjectsDTO[] = [
  // Frontend
  {
    id: 'skill-nextjs',
    name: 'Next.js',
    slug: 'nextjs',
    group: 'FRONTEND',
    iconKey: 'layers',
    displayOrder: 1,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
    ],
  },
  {
    id: 'skill-react',
    name: 'React',
    slug: 'react',
    group: 'FRONTEND',
    iconKey: 'atom',
    displayOrder: 2,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
    ],
  },
  {
    id: 'skill-typescript',
    name: 'TypeScript',
    slug: 'typescript',
    group: 'FRONTEND',
    iconKey: 'code',
    displayOrder: 3,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
    ],
  },
  {
    id: 'skill-tailwind',
    name: 'Tailwind CSS',
    slug: 'tailwind-css',
    group: 'FRONTEND',
    iconKey: 'palette',
    displayOrder: 4,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-social',
        slug: 'social-media-dashboard',
        title: 'Social Media Dashboard',
        status: 'DONE',
      },
      {
        id: 'proj-pharmacy',
        slug: 'pharmacy-management-system',
        title: 'Pharmacy Management System',
        status: 'DONE',
      },
    ],
  },
  {
    id: 'skill-framer',
    name: 'Framer Motion',
    slug: 'framer-motion',
    group: 'FRONTEND',
    iconKey: 'sparkles',
    displayOrder: 5,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
    ],
  },
  // Backend
  {
    id: 'skill-nodejs',
    name: 'Node.js',
    slug: 'nodejs',
    group: 'BACKEND',
    iconKey: 'server',
    displayOrder: 6,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
    ],
  },
  {
    id: 'skill-express',
    name: 'Express.js',
    slug: 'expressjs',
    group: 'BACKEND',
    iconKey: 'route',
    displayOrder: 7,
    projects: [
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
    ],
  },
  {
    id: 'skill-java',
    name: 'Java',
    slug: 'java',
    group: 'BACKEND',
    iconKey: 'cpu',
    displayOrder: 8,
    projects: [
      {
        id: 'proj-tax',
        slug: 'tax-management-system',
        title: 'Tax Management System',
        status: 'DONE',
      },
    ],
  },
  {
    id: 'skill-chapa',
    name: 'Chapa Payments',
    slug: 'chapa-payments',
    group: 'BACKEND',
    iconKey: 'credit-card',
    displayOrder: 9,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-tax',
        slug: 'tax-management-system',
        title: 'Tax Management System',
        status: 'DONE',
      },
    ],
  },
  // Database
  {
    id: 'skill-postgresql',
    name: 'PostgreSQL',
    slug: 'postgresql',
    group: 'DATABASE',
    iconKey: 'database',
    displayOrder: 10,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
    ],
  },
  {
    id: 'skill-prisma',
    name: 'Prisma ORM',
    slug: 'prisma',
    group: 'DATABASE',
    iconKey: 'table',
    displayOrder: 11,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
    ],
  },
  {
    id: 'skill-mysql',
    name: 'MySQL',
    slug: 'mysql',
    group: 'DATABASE',
    iconKey: 'database',
    displayOrder: 12,
    projects: [
      {
        id: 'proj-tax',
        slug: 'tax-management-system',
        title: 'Tax Management System',
        status: 'DONE',
      },
    ],
  },
  // DevOps
  {
    id: 'skill-vercel',
    name: 'Vercel',
    slug: 'vercel',
    group: 'DEVOPS',
    iconKey: 'cloud',
    displayOrder: 13,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
    ],
  },
  {
    id: 'skill-docker',
    name: 'Docker',
    slug: 'docker',
    group: 'DEVOPS',
    iconKey: 'box',
    displayOrder: 14,
    projects: [
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
    ],
  },
  {
    id: 'skill-github-actions',
    name: 'GitHub Actions',
    slug: 'github-actions',
    group: 'DEVOPS',
    iconKey: 'workflow',
    displayOrder: 15,
    projects: [
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
    ],
  },
  // Tools
  {
    id: 'skill-git',
    name: 'Git & GitHub',
    slug: 'git-github',
    group: 'TOOLS',
    iconKey: 'git-branch',
    displayOrder: 16,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-berry',
        slug: 'berry-delivery-system',
        title: 'Berry Delivery System',
        status: 'IN_PROGRESS',
      },
      {
        id: 'proj-tax',
        slug: 'tax-management-system',
        title: 'Tax Management System',
        status: 'DONE',
      },
    ],
  },
  {
    id: 'skill-figma',
    name: 'Figma',
    slug: 'figma',
    group: 'TOOLS',
    iconKey: 'pen-tool',
    displayOrder: 17,
    projects: [
      {
        id: 'proj-agri',
        slug: 'agricultural-marketplace',
        title: 'Agricultural Marketplace',
        status: 'IN_PROGRESS',
      },
    ],
  },
];

export const DEFAULT_PROJECTS: ProjectDTO[] = [
  {
    id: 'proj-agri',
    slug: 'agricultural-marketplace',
    title: 'Agricultural Marketplace',
    summary:
      'A multi-role agricultural commerce platform connecting farmers, buyers, and administrators with secure authentication, product listings, and role-based dashboards.',
    category: 'FULLSTACK',
    status: 'IN_PROGRESS',
    featured: true,
    displayOrder: 1,
    repoUrl: 'https://github.com/richdadpoordad?tab=repositories',
    demoUrl: null,
    coverImageUrl: '/images/project-agri.jpg',
    screenshots: ['/images/project-agri.jpg'],
    problem:
      'Local agricultural producers and wholesale buyers often rely on fragmented offline coordination, leading to opaque pricing, delayed order confirmation, and limited visibility into available harvest inventory.',
    myRole:
      'Fullstack Developer & UI Architect — designed the database schema, implemented secure registration/login with role-based access control, built dedicated Farmer/Buyer/Admin dashboards, and structured Chapa payment integration.',
    architectureMd:
      'Next.js App Router frontend communicating with REST/Server Action handlers, backed by Prisma ORM, PostgreSQL, role-guarded middleware, and Chapa payment webhooks.',
    architectureNodes: [
      {
        id: 'client',
        label: 'Next.js Web Client',
        detail: 'Landing, Catalog, Farmer & Buyer Dashboards',
        layer: 'client',
      },
      {
        id: 'api',
        label: 'RBAC API & Auth Layer',
        detail: 'Session validation, role guards, Zod schemas',
        layer: 'api',
      },
      {
        id: 'service',
        label: 'Order & Payment Engine',
        detail: 'Inventory reservation & Chapa checkout webhook',
        layer: 'service',
      },
      {
        id: 'data',
        label: 'PostgreSQL + Prisma',
        detail: 'Users, Listings, Orders, Settlements',
        layer: 'data',
      },
    ],
    features: [
      'Conversion-focused public landing page with live produce catalog preview',
      'Secure registration and login with role-based route protection',
      'Dedicated Farmer dashboard for harvest listing, pricing, and stock management',
      'Buyer dashboard for order tracking and checkout flow',
      'Admin moderation panel for marketplace verification and oversight',
    ],
    databaseDesign:
      'Core tables: User (role: FARMER | BUYER | ADMIN), ProduceListing (quantity, unitPrice, harvestLocation, farmerId), Order & OrderItem (transactional stock deduction), PaymentTransaction (Chapa reference & verification status).',
    challenges:
      'Preventing unauthorized cross-role data mutations while keeping the listing and checkout flow straightforward on low-bandwidth connections.',
    solutions:
      'Enforced server-side role verification at every API boundary, normalized inventory queries with indexed Prisma relations, and minimized client JavaScript bundles.',
    results:
      'Active fullstack implementation with role-based access control, normalized produce inventory schema, and payment checkout architecture.',
    skills: DEFAULT_SKILLS.filter((s) =>
      ['nextjs', 'react', 'typescript', 'tailwind-css', 'nodejs', 'postgresql', 'prisma', 'chapa-payments', 'vercel', 'git-github'].includes(s.slug)
    ),
  },
  {
    id: 'proj-berry',
    slug: 'berry-delivery-system',
    title: 'Berry Delivery System',
    summary:
      'End-to-end multi-role delivery platform featuring phone OTP authentication, product catalog, real-time order lifecycle management, and payment processing across four user roles.',
    category: 'FULLSTACK',
    status: 'IN_PROGRESS',
    featured: true,
    displayOrder: 2,
    repoUrl: 'https://github.com/richdadpoordad/delivery-system',
    demoUrl: null, // [Placeholder: Add live demo URL once deployed]
    coverImageUrl: '/images/project-berry.jpg',
    screenshots: ['/images/project-berry.jpg'],
    problem:
      'Coordinating orders across customers, local vendors, and delivery drivers requires deterministic order states and frictionless mobile-first sign-in without password fatigue.',
    myRole:
      'Lead Fullstack Developer — architected phone OTP verification, designed the four-role permission matrix (Customer, Vendor, Driver, Admin), and built catalog, cart, and order state workflows.',
    architectureMd:
      'Modular client interfaces for Customer, Vendor, Driver, and Admin connected to Node.js/Next.js API endpoints, OTP verification service, payment gateway, and PostgreSQL state machine.',
    architectureNodes: [
      {
        id: 'client',
        label: '4-Role Interfaces',
        detail: 'Customer, Vendor, Driver & Admin views',
        layer: 'client',
      },
      {
        id: 'api',
        label: 'Phone OTP & Auth',
        detail: 'Time-bound OTP verification & JWT/session guard',
        layer: 'api',
      },
      {
        id: 'service',
        label: 'Order State Machine',
        detail: 'Pending -> Confirmed -> Dispatched -> Delivered',
        layer: 'service',
      },
      {
        id: 'data',
        label: 'PostgreSQL + Prisma',
        detail: 'Catalog, Orders, Driver Assignments, Payments',
        layer: 'data',
      },
    ],
    features: [
      'Phone OTP login flow tailored for mobile-first users',
      'Vendor storefront & product catalog management',
      'End-to-end order processing with explicit status transitions',
      'Payment integration and transaction status reconciliation',
      'Role-scoped dashboards for Customer, Vendor, Driver, and Admin',
    ],
    databaseDesign:
      'Normalized schema linking User (Customer/Vendor/Driver/Admin), OtpVerification (hashed code + expiry + attempts), Product, Order (status enum + driverId), and PaymentRecord.',
    challenges:
      'Keeping order state transitions consistent when vendors prepare items and drivers claim or complete deliveries concurrently.',
    solutions:
      'Modeled explicit state-transition guards on the server and wrapped order assignment and status updates inside atomic database transactions.',
    results:
      'Active development repository on GitHub featuring phone OTP authentication, 4-role dashboards, and transactional order state management.',
    skills: DEFAULT_SKILLS.filter((s) =>
      ['nextjs', 'react', 'typescript', 'tailwind-css', 'nodejs', 'expressjs', 'postgresql', 'prisma', 'chapa-payments', 'docker', 'git-github'].includes(s.slug)
    ),
  },
  {
    id: 'proj-social',
    slug: 'social-media-dashboard',
    title: 'Social Media Dashboard',
    summary:
      'Analytics dashboard for tracking social media engagement, audience growth, post performance, and scheduled campaigns with interactive charts.',
    category: 'FULLSTACK',
    status: 'DONE',
    featured: true,
    displayOrder: 3,
    repoUrl: 'https://github.com/richdadpoordad?tab=repositories',
    demoUrl: null,
    coverImageUrl: '/images/project-tax.png',
    screenshots: ['/images/project-tax.png'],
    problem:
      'Marketing teams and creators often track engagement across multiple platforms in disconnected spreadsheets, making it hard to spot trends quickly.',
    myRole:
      'Fullstack Developer — designed the analytics data model, built REST APIs for metrics aggregation, and created responsive chart views.',
    architectureMd:
      'Next.js frontend with interactive data visualizations backed by Node.js/Express APIs and PostgreSQL.',
    architectureNodes: [
      {
        id: 'client',
        label: 'Analytics UI',
        detail: 'Engagement charts, KPI cards, campaign filters',
        layer: 'client',
      },
      {
        id: 'api',
        label: 'Metrics API',
        detail: 'Date-range aggregation & role-based access',
        layer: 'api',
      },
      {
        id: 'service',
        label: 'Sync & Reporting',
        detail: 'Scheduled metric snapshots & CSV export',
        layer: 'service',
      },
      {
        id: 'data',
        label: 'PostgreSQL',
        detail: 'Accounts, Posts, EngagementSnapshots',
        layer: 'data',
      },
    ],
    features: [
      'Real-time engagement and follower growth visualizations',
      'Date-range and platform filtering',
      'Campaign performance comparison table',
      'Responsive layout for desktop and mobile',
    ],
    databaseDesign:
      'Relational tables for SocialAccount, PostMetric, Campaign, and DailySnapshot indexed by accountId and recordedAt.',
    challenges:
      'Keeping dashboard queries fast when aggregating time-series engagement metrics.',
    solutions:
      'Added composite indexes on date/account columns and pre-aggregated daily metric summaries.',
    results:
      'Completed project with clean, responsive analytics views.',
    skills: DEFAULT_SKILLS.filter((s) =>
      ['nextjs', 'react', 'typescript', 'tailwind-css', 'nodejs', 'postgresql', 'git-github'].includes(s.slug)
    ),
  },
  {
    id: 'proj-pharmacy',
    slug: 'pharmacy-management-system',
    title: 'Pharmacy Management System',
    summary:
      'Inventory, prescription, and point-of-sale management system for pharmacies with expiry alerts, stock tracking, and role-based access.',
    category: 'FULLSTACK',
    status: 'DONE',
    featured: false,
    displayOrder: 4,
    repoUrl: 'https://github.com/richdadpoordad?tab=repositories',
    demoUrl: null,
    coverImageUrl: '/images/hero-bg.jpg',
    screenshots: ['/images/hero-bg.jpg'],
    problem:
      'Manual medicine inventory tracking leads to stockouts, expired medication waste, and slow billing at the counter.',
    myRole:
      'Fullstack Developer — built medicine inventory CRUD, expiry alert logic, billing/POS workflow, and pharmacist/admin roles.',
    architectureMd:
      'Role-based web application with transactional stock updates and relational database persistence.',
    architectureNodes: [
      {
        id: 'client',
        label: 'POS & Inventory UI',
        detail: 'Pharmacist billing, stock & expiry dashboard',
        layer: 'client',
      },
      {
        id: 'api',
        label: 'RBAC & Validation',
        detail: 'Admin & Pharmacist role guards',
        layer: 'api',
      },
      {
        id: 'service',
        label: 'Stock & Billing Engine',
        detail: 'Atomic stock deduction & expiry alerts',
        layer: 'service',
      },
      {
        id: 'data',
        label: 'PostgreSQL + Prisma',
        detail: 'Medicines, Batches, Prescriptions, Invoices',
        layer: 'data',
      },
    ],
    features: [
      'Medicine catalog with batch and expiry date tracking',
      'Low-stock and near-expiry alert indicators',
      'Fast point-of-sale invoicing and receipt generation',
      'Role-based access for Admin and Pharmacist',
    ],
    databaseDesign:
      'Normalized schema for Medicine, StockBatch (expiryDate, quantity), Supplier, Prescription, and SaleInvoice.',
    challenges:
      'Preventing negative stock counts during concurrent counter sales.',
    solutions:
      'Wrapped invoice creation and batch quantity updates inside atomic database transactions.',
    results:
      'Completed project streamlining inventory and counter billing.',
    skills: DEFAULT_SKILLS.filter((s) =>
      ['nextjs', 'typescript', 'tailwind-css', 'nodejs', 'postgresql', 'prisma', 'git-github'].includes(s.slug)
    ),
  },
];

export const DEFAULT_EXPERIENCES: ExperienceDTO[] = [
  {
    id: 'exp-education-wachemo',
    role: 'Bachelor of Science in Software Engineering',
    company: 'Wachemo University',
    location: 'Hossana, Ethiopia',
    periodLabel: '2019 – 2023',
    description:
      'Completed undergraduate training in software engineering principles, algorithms and data structures, database systems, web technologies, and software architecture.',
    highlights: [
      'Software Engineering Principles & System Design',
      'Database Systems (PostgreSQL, MySQL) & Data Modeling',
      'Fullstack Web & Mobile Application Development',
    ],
    tags: ['Software Engineering', 'Algorithms', 'Databases', 'Web Systems'],
    isEducation: true,
    gpa: '3.5 / 4.0',
    displayOrder: 1,
  },
  {
    id: 'exp-freelance',
    role: 'Fullstack Developer & Freelancer',
    company: 'Independent / Remote',
    location: 'Addis Ababa, Ethiopia',
    periodLabel: '2022 – Present',
    description:
      'Designing and developing responsive fullstack web applications, role-based dashboards, and payment-integrated platforms using Next.js, TypeScript, Node.js, and PostgreSQL.',
    highlights: [
      'Built multi-role web architectures (Agricultural Marketplace, Berry Delivery System)',
      'Integrated local and international payment workflows including Chapa',
      'Focused on accessible UI, clean API contracts, and responsive layouts',
    ],
    tags: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    isEducation: false,
    gpa: null,
    displayOrder: 2,
  },
  {
    id: 'exp-intern',
    role: 'Web Development Intern',
    company: 'Local Tech Startup',
    location: 'Addis Ababa, Ethiopia',
    periodLabel: '2021 – 2022',
    description:
      'Assisted in developing and maintaining client web applications, practicing Git-based collaboration, responsive UI implementation, and agile delivery.',
    highlights: [
      'Collaborated on production web components using HTML, CSS, JavaScript, and Git',
      'Practiced agile workflows, issue tracking, and responsive cross-browser QA',
    ],
    tags: ['JavaScript', 'HTML/CSS', 'Git', 'Responsive Design'],
    isEducation: false,
    gpa: null,
    displayOrder: 3,
  },
];

export const DEFAULT_CERTIFICATES: CertificateDTO[] = [
  {
    id: 'cert-fcc-rwd',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    issuedYear: 2023,
    category: 'Frontend',
    credentialUrl: null,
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

// Strictly empty unless real verified testimonials exist in PostgreSQL.
export const DEFAULT_TESTIMONIALS: TestimonialDTO[] = [];
