import { describe, expect, it } from 'vitest';
import { contactFormSchema } from '@/lib/validations/contact';
import { checkRateLimit, resetRateLimitStore } from '@/lib/rate-limit';

describe('contactFormSchema', () => {
  it('accepts valid general inquiry', () => {
    const result = contactFormSchema.safeParse({
      type: 'GENERAL',
      name: 'Melese Tester',
      email: 'tester@example.com',
      subject: 'Software Engineering Role',
      message: 'We would love to schedule an introductory engineering interview.',
      website: '',
    });
    expect(result.success).toBe(true);
  });

  it('rejects invalid email and short message', () => {
    const result = contactFormSchema.safeParse({
      type: 'GENERAL',
      name: 'A',
      email: 'not-an-email',
      subject: 'Hi',
      message: 'short',
      website: '',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      expect(errors.name).toBeDefined();
      expect(errors.email).toBeDefined();
      expect(errors.subject).toBeDefined();
      expect(errors.message).toBeDefined();
    }
  });

  it('rejects filled honeypot field', () => {
    const result = contactFormSchema.safeParse({
      type: 'GENERAL',
      name: 'Spam Bot',
      email: 'bot@example.com',
      subject: 'Buy links',
      message: 'This is an automated message attempting to bypass.',
      website: 'https://spam.example.com',
    });
    expect(result.success).toBe(false);
  });
});

describe('checkRateLimit', () => {
  it('blocks requests exceeding the limit within window and resets after window', () => {
    resetRateLimitStore();
    const start = 1_000_000;

    for (let i = 0; i < 3; i++) {
      const res = checkRateLimit('ip:1', 3, 60_000, start + i * 1000);
      expect(res.allowed).toBe(true);
    }

    const blocked = checkRateLimit('ip:1', 3, 60_000, start + 5000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);

    const afterReset = checkRateLimit('ip:1', 3, 60_000, start + 61_000);
    expect(afterReset.allowed).toBe(true);
  });
});
