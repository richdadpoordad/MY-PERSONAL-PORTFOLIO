import { z } from 'zod';

export const contactFormSchema = z.object({
  type: z.enum(['GENERAL', 'FREELANCE_REQUEST']).default('GENERAL'),
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(80, 'Name must be 80 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please provide a valid email address.')
    .max(120, 'Email must be 120 characters or fewer.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Subject must be at least 3 characters.')
    .max(120, 'Subject must be 120 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(3000, 'Message must be 3000 characters or fewer.'),
  budgetRange: z.string().trim().max(60).optional(),
  timeline: z.string().trim().max(60).optional(),
  // Honeypot field: must remain empty
  website: z.string().max(0).optional().default(''),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
