import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ResumeVersionsClient } from '@/components/resume/ResumeVersionsClient';
import { ContactForm } from '@/components/contact/ContactForm';
import { CopyEmailButton } from '@/components/contact/CopyEmailButton';
import { DEFAULT_PROFILE } from '@/lib/data/default-portfolio';

beforeEach(() => {
  if (!('IntersectionObserver' in globalThis)) {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      }
    );
  }
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Public Resume, Copy Email & Formspree Contact UI', () => {
  it('renders public resume versions with Preview toggle and direct Download PDF links', () => {
    render(<ResumeVersionsClient profile={DEFAULT_PROFILE} />);

    expect(screen.getByText('Software Engineer Resume')).toBeInTheDocument();
    expect(screen.getByText('Fullstack Developer Resume')).toBeInTheDocument();
    expect(screen.queryByText(/Sign in/i)).not.toBeInTheDocument();

    const downloadLinks = screen.getAllByRole('link', { name: /Download PDF/i });
    expect(downloadLinks).toHaveLength(2);
    expect(downloadLinks[0]).toHaveAttribute('href', '/api/resumes/software-engineer');
    expect(downloadLinks[1]).toHaveAttribute('href', '/api/resumes/fullstack-developer');

    const previewBtn = screen.getByRole('button', { name: 'Preview' });
    fireEvent.click(previewBtn);
    expect(
      screen.getByText(/Focused on end-to-end Next\.js \(App Router\)/i)
    ).toBeInTheDocument();
  });

  it('copies contact email to clipboard and announces copied status', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<CopyEmailButton email="melesemuche70@gmail.com" />);
    fireEvent.click(screen.getByRole('button', { name: /Copy email/i }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('melesemuche70@gmail.com');
      expect(screen.getByText('Copied!')).toBeInTheDocument();
    });
  });

  it('validates and delivers project ideas directly to Formspree with FormData without duplicating via /api/contact', async () => {
    const formspreePayloads: Array<Record<string, unknown>> = [];
    const apiPayloads: Array<Record<string, unknown>> = [];
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.includes('/api/contact')) {
        apiPayloads.push(JSON.parse(String(init?.body || '{}')));
        return new Response(
          JSON.stringify({ ok: true, emailDelivered: true, persistedToDb: false }),
          { status: 201 }
        );
      }

      if (init?.body instanceof FormData) {
        formspreePayloads.push(Object.fromEntries(init.body.entries()));
      } else {
        formspreePayloads.push(JSON.parse(String(init?.body || '{}')));
      }
      return new Response(JSON.stringify({ ok: true, next: '/thanks' }), { status: 200 });
    });
    vi.stubGlobal('fetch', fetchMock);

    render(<ContactForm mode="FREELANCE_REQUEST" />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Hiring Team' },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'recruiter@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Subject/i), {
      target: { value: 'SWE Internship' },
    });
    fireEvent.change(screen.getByLabelText(/Estimated Budget/i), {
      target: { value: '$1,000 – $3,000' },
    });
    fireEvent.change(screen.getByLabelText(/Target Timeline/i), {
      target: { value: '2 – 4 weeks' },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Public contact submission to deliver to inbox.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    await waitFor(() => {
      expect(screen.getByText('Sent success')).toBeInTheDocument();
    });

    const payload = formspreePayloads[0];
    expect(payload).toBeDefined();
    expect(payload.inquiryType).toBe('FREELANCE_REQUEST');
    expect(payload.budgetRange).toBe('$1,000 – $3,000');
    expect(payload.timeline).toBe('2 – 4 weeks');
    expect(payload.email).toBe('recruiter@example.com');

    await waitFor(() => {
      expect(apiPayloads[0]?.skipFormspree).toBe(true);
    });
  });

  it('falls back to /api/contact server relay if direct browser Formspree request fails, and shows error if relay fails', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new TypeError('Blocked by ad-blocker'))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ ok: true, emailDelivered: true, persistedToDb: false }),
          { status: 201 }
        )
      )
      .mockRejectedValueOnce(new TypeError('Blocked by ad-blocker'))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            ok: false,
            emailDelivered: false,
            persistedToDb: true,
            error: 'Formspree rejected submission',
          }),
          { status: 502 }
        )
      );
    vi.stubGlobal('fetch', fetchMock);

    render(<ContactForm mode="GENERAL" />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Jane Doe' },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'jane@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Subject/i), {
      target: { value: 'Software Engineer Role' },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Testing server relay fallback when browser fetch is blocked.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    await waitFor(() => {
      expect(screen.getByText('Sent success')).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Jane Doe' },
    });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'jane@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Subject/i), {
      target: { value: 'Retry Role' },
    });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Should fail cleanly even if persistedToDb was true.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));

    await waitFor(() => {
      expect(screen.getByText(/Formspree rejected submission/i)).toBeInTheDocument();
    });
  });
});
