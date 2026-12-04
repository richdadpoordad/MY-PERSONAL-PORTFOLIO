import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatStatusLabel(status: 'DONE' | 'IN_PROGRESS' | 'ARCHIVED'): string {
  switch (status) {
    case 'DONE':
      return 'Completed';
    case 'IN_PROGRESS':
      return 'In Progress';
    case 'ARCHIVED':
      return 'Archived';
  }
}

export function formatCategoryLabel(
  category: 'FULLSTACK' | 'FRONTEND' | 'BACKEND' | 'MOBILE' | 'TOOLS'
): string {
  switch (category) {
    case 'FULLSTACK':
      return 'Fullstack';
    case 'FRONTEND':
      return 'Frontend';
    case 'BACKEND':
      return 'Backend';
    case 'MOBILE':
      return 'Mobile';
    case 'TOOLS':
      return 'Tools';
  }
}
