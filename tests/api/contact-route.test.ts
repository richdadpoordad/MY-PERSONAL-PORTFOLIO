import { beforeEach, describe, expect, it, vi } from 'vitest';
import { OPTIONS, POST } from '@/app/api/contact/route';
import { resetRateLimitStore } from '@/lib/rate-limit';
import { sendPortfolioEmail } from '@/lib/email';

vi.mock('@/lib/email', () => ({
  sendPortfolioEmail: vi.fn(),
}));

describe('POST /api/contact', () => {
  beforeEach(() => {
    resetRateLimitStore();
    vi.clearAllMocks();
    vi.mocked(sendPortfolioEmail).mockResolvedValue({
      delivered: true,
      provider: 'formspree',
    });
  });

  it('returns 201 for a valid contact submission', async () => {
    const req = new Request('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '203.0.113.10',
      },
      body: JSON.stringify({
        type: 'GENERAL',
        name: 'Recruiter Name',
        email: 'recruiter@example.com',
        subject: 'Fullstack Role',
        message: 'Hello Melese, let us discuss our upcoming software engineering role.',
        website: '',
      }),
    });

    const res = await POST(req);
    const json = (await res.json()) as { ok?: boolean };
    expect(res.status).toBe(201);
    expect(json.ok).toBe(true);
  });

  it('returns 400 with fieldErrors for invalid payload', async () => {
    const req = new Request('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '203.0.113.11',
      },
      body: JSON.stringify({
        name: '',
        email: 'bad',
        subject: 'x',
        message: 'short',
      }),
    });

    const res = await POST(req);
    const json = (await res.json()) as { fieldErrors?: Record<string, string[]> };
    expect(res.status).toBe(400);
    expect(json.fieldErrors?.email).toBeDefined();
  });

  it('silently filters honeypot submissions with 200', async () => {
    const req = new Request('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '203.0.113.12',
      },
      body: JSON.stringify({
        name: 'Bot',
        email: 'bot@example.com',
        subject: 'Promo',
        message: 'Automated spam message content here.',
        website: 'http://bot.example.com',
      }),
    });

    const res = await POST(req);
    const json = (await res.json()) as { id?: string };
    expect(res.status).toBe(200);
    expect(json.id).toBe('filtered');
  });

  it('returns 429 after exceeding rate limit', async () => {
    const makeReq = () =>
      new Request('http://localhost:3000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-forwarded-for': '203.0.113.99',
        },
        body: JSON.stringify({
          name: 'Tester',
          email: 'tester@example.com',
          subject: 'Hello there',
          message: 'Checking rate limiting behavior across multiple requests.',
        }),
      });

    for (let i = 0; i < 5; i++) {
      const okRes = await POST(makeReq());
      expect(okRes.status).toBe(201);
    }

    const throttled = await POST(makeReq());
    expect(throttled.status).toBe(429);
  });

  it('responds to OPTIONS preflight with CORS headers and 204 status', async () => {
    const res = await OPTIONS();
    expect(res.status).toBe(204);
    expect(res.headers.get('access-control-allow-methods')).toContain('POST');
  });
});
