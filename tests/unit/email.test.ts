import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sendPortfolioEmail } from '@/lib/email';

describe('sendPortfolioEmail', () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.RESEND_API_KEY;
    process.env.FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjgarqnj';
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.unstubAllGlobals();
  });

  it('delivers to Formspree with Origin and Referer headers even when RESEND_API_KEY is configured', async () => {
    process.env.RESEND_API_KEY = 're_test_key';
    const calls: Array<{ url: string; headers: Record<string, string>; body: Record<string, unknown> }> =
      [];

    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input.toString();
      calls.push({
        url,
        headers: (init?.headers as Record<string, string>) || {},
        body: JSON.parse(String(init?.body || '{}')),
      });
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    });
    vi.stubGlobal('fetch', fetchMock);

    const res = await sendPortfolioEmail({
      type: 'GENERAL',
      fromName: 'Google Recruiter',
      fromEmail: 'recruiter@google.com',
      subject: 'SWE Role',
      message: 'We would love to connect regarding a Software Engineer opening.',
      requestOrigin: 'https://melese.vercel.app',
    });

    expect(res).toEqual({ delivered: true, provider: 'formspree' });
    expect(calls[0]?.url).toBe('https://formspree.io/f/mjgarqnj');
    expect(calls[0]?.headers.Origin).toBe('https://melese.vercel.app');
    expect(calls[0]?.headers.Referer).toBe('https://melese.vercel.app');
    expect(calls[0]?.body.email).toBe('recruiter@google.com');
    expect(calls.some((call) => call.url.includes('api.resend.com'))).toBe(true);
  });

  it('returns detailed Formspree error when Formspree rejects payload', async () => {
    const fetchMock = vi.fn(async () => {
      return new Response(
        JSON.stringify({
          error: 'Validation errors',
          errors: [{ message: 'Email address rejected' }],
        }),
        { status: 422 }
      );
    });
    vi.stubGlobal('fetch', fetchMock);

    const res = await sendPortfolioEmail({
      type: 'GENERAL',
      fromName: 'Test User',
      fromEmail: 'bad@example.com',
      subject: 'Hello',
      message: 'Testing Formspree rejection error propagation.',
    });

    expect(res.delivered).toBe(false);
    expect(res.provider).toBe('formspree');
    expect(res.error).toContain('Email address rejected');
  });

  it('skips duplicate Formspree post when skipFormspree is true', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const res = await sendPortfolioEmail({
      type: 'GENERAL',
      fromName: 'Jane Doe',
      fromEmail: 'jane@example.com',
      subject: 'Role',
      message: 'Already sent via client browser.',
      skipFormspree: true,
    });

    expect(res).toEqual({ delivered: true, provider: 'formspree-client' });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
