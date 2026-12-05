export type Locale = 'en' | 'am' | 'om';

export type ProjectStatus = 'DONE' | 'IN_PROGRESS' | 'ARCHIVED';
export type ProjectCategory = 'FULLSTACK' | 'FRONTEND' | 'BACKEND' | 'MOBILE' | 'TOOLS';
export type SkillGroup = 'FRONTEND' | 'BACKEND' | 'DATABASE' | 'DEVOPS' | 'TOOLS';

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
  layer: 'client' | 'api' | 'service' | 'data';
}

export interface ProjectDTO {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  status: ProjectStatus;
  statusLabel?: string;
  featured: boolean;
  displayOrder: number;
  repoUrl: string | null;
  demoUrl: string | null;
  coverImageUrl: string | null;
  screenshots: string[];
  problem: string | null;
  myRole: string | null;
  architectureMd: string | null;
  architectureNodes?: ArchitectureNode[];
  features: string[];
  databaseDesign: string | null;
  security: string | null;
  challenges: string | null;
  solutions: string | null;
  results: string | null;
  skills: SkillSummaryDTO[];
}

export interface SkillSummaryDTO {
  id: string;
  name: string;
  slug: string;
  group: SkillGroup;
  iconKey: string | null;
}

export interface SkillWithProjectsDTO extends SkillSummaryDTO {
  displayOrder: number;
  projects: {
    id: string;
    slug: string;
    title: string;
    status: ProjectStatus;
  }[];
}

export interface ExperienceDTO {
  id: string;
  role: string;
  company: string;
  location: string;
  periodLabel: string;
  description: string;
  highlights: string[];
  tags: string[];
  isEducation: boolean;
  gpa: string | null;
  displayOrder: number;
}

export interface CertificateDTO {
  id: string;
  title: string;
  issuer: string;
  issuedYear: number;
  category: string;
  credentialUrl: string | null;
}

export interface TestimonialDTO {
  id: string;
  authorName: string;
  authorRole: string;
  company: string | null;
  quote: string;
}

export interface ProfileDTO {
  fullName: string;
  title: string;
  valueStatement: string;
  bioParagraphs: string[];
  careerGoals: string[];
  location: string;
  openToWork: boolean;
  availabilityTxt: string;
  email: string;
  phone: string | null;
  githubUrl: string;
  linkedinUrl: string | null;
  youtubeUrl: string | null;
  avatarUrl: string;
  resumeUrl: string;
}
