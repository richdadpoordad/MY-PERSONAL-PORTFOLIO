import { CERTIFICATES_DATA, EXPERIENCES_DATA, PROFILE_DATA } from '@/data/profile';
import { PROJECTS_DATA } from '@/data/projects';
import { SKILLS_DATA } from '@/data/skills';
import type { TestimonialDTO } from '@/types/portfolio';

export const DEFAULT_PROFILE = PROFILE_DATA;
export const DEFAULT_SKILLS = SKILLS_DATA;
export const DEFAULT_PROJECTS = PROJECTS_DATA;
export const DEFAULT_EXPERIENCES = EXPERIENCES_DATA;
export const DEFAULT_CERTIFICATES = CERTIFICATES_DATA;

// Kept strictly empty unless verified real testimonials are added.
export const DEFAULT_TESTIMONIALS: TestimonialDTO[] = [];
