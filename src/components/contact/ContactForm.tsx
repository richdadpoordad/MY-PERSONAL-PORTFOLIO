'use client';

import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { contactFormSchema } from '@/lib/validations/contact';
import { useLocale } from '@/components/providers/AppProviders';
import { cn } from '@/lib/utils';

interface ContactFormProps {
  mode?: 'GENERAL' | 'FREELANCE_REQUEST';
  defaultSubject?: string;
}

export function ContactForm({
  mode = 'GENERAL',
  defaultSubject = '',
}: ContactFormProps) {
  const { t } = useLocale();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [budgetRange, setBudgetRange] = useState('');
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const formspreeUrl =
    (process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || '').trim() ||
    'https://formspree.io/f/mjgarqnj';
  const apiBase = (process.env.NEXT_PUBLIC_API_URL || '').trim().replace(/\/$/, '');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldErrors({});
    setStatusMessage('');

    const payload = {
      type: mode,
      name,
      email,
      subject,
      message,
      budgetRange: mode === 'FREELANCE_REQUEST' ? budgetRange : undefined,
      timeline: mode === 'FREELANCE_REQUEST' ? timeline : undefined,
      website,
    };

    // Silent client-side honeypot protection matching API behavior
    if (website.trim().length > 0) {
      setStatus('success');
      setStatusMessage('Sent success');
      return;
    }

    const parsed = contactFormSchema.safeParse(payload);
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setStatus('error');
      setStatusMessage('Please review the highlighted fields below.');
      return;
    }

    setStatus('submitting');

    const details = [
      `Inquiry Type: ${parsed.data.type}`,
      parsed.data.budgetRange ? `Budget Range: ${parsed.data.budgetRange}` : null,
      parsed.data.timeline ? `Timeline: ${parsed.data.timeline}` : null,
      '',
      parsed.data.message,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const fetchWithTimeout = async (
      url: string,
      init: RequestInit,
      timeoutMs: number
    ): Promise<Response> => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        return await fetch(url, { ...init, signal: controller.signal });
      } finally {
        clearTimeout(timer);
      }
    };

    const sendDirectToFormspree = async (): Promise<{
      delivered: boolean;
      error?: string;
    }> => {
      const formData = new FormData();
      formData.append('inquiryType', parsed.data.type);
      formData.append('name', parsed.data.name);
      formData.append('email', parsed.data.email);
      formData.append('subject', parsed.data.subject);
      if (parsed.data.budgetRange) {
        formData.append('budgetRange', parsed.data.budgetRange);
      }
      if (parsed.data.timeline) {
        formData.append('timeline', parsed.data.timeline);
      }
      formData.append('message', details);
      formData.append(
        '_subject',
        `[Portfolio ${parsed.data.type === 'FREELANCE_REQUEST' ? 'Project Idea' : 'Contact'}] ${parsed.data.subject}`
      );
      formData.append('_gotcha', '');

      try {
        const fsRes = await fetchWithTimeout(
          formspreeUrl,
          {
            method: 'POST',
            headers: {
              Accept: 'application/json',
            },
            body: formData,
          },
          12_000
        );

        const fsJson = (await fsRes.json().catch(() => null)) as {
          ok?: boolean;
          error?: string;
          errors?: Array<{ message?: string }>;
        } | null;

        if (fsRes.ok && fsJson?.ok !== false) {
          return { delivered: true };
        }

        const fsError =
          fsJson?.errors?.map((err) => err.message).filter(Boolean).join(' ') ||
          fsJson?.error ||
          `Formspree returned HTTP ${fsRes.status}`;
        return { delivered: false, error: fsError };
      } catch (err) {
        return {
          delivered: false,
          error: err instanceof Error ? err.message : undefined,
        };
      }
    };

    const resetFormFields = () => {
      setName('');
      setEmail('');
      setSubject(defaultSubject);
      setBudgetRange('');
      setTimeline('');
      setMessage('');
    };

    try {
      // 1. Submit directly to Formspree from the browser first (zero CORS preflight via FormData)
      const directResult = await sendDirectToFormspree();

      if (directResult.delivered) {
        setStatus('success');
        setStatusMessage('Sent success');
        resetFormFields();

        // Best-effort record keeping without duplicating the Formspree submission
        try {
          await fetchWithTimeout(
            `${apiBase}/api/contact`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ ...parsed.data, skipFormspree: true }),
            },
            4_000
          );
        } catch {
          // Formspree already delivered directly from the browser
        }
        return;
      }

      // 2. Fallback to /api/contact server relay (handles ad-blockers or privacy extensions)
      let delivered = false;
      let serverError = directResult.error;

      try {
        const res = await fetchWithTimeout(
          `${apiBase}/api/contact`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...parsed.data, skipFormspree: false }),
          },
          12_000
        );

        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          error?: string;
          fieldErrors?: Record<string, string[]>;
          emailDelivered?: boolean;
        };

        if (res.status === 400 || res.status === 422 || res.status === 429) {
          if (data.fieldErrors) setFieldErrors(data.fieldErrors);
          setStatus('error');
          setStatusMessage(
            data.error || 'Could not send message. Please check the form fields and try again.'
          );
          return;
        }

        delivered = Boolean(res.ok && data.emailDelivered);
        if (!delivered && data.error) {
          serverError = data.error;
        }
      } catch (err) {
        if (!serverError && err instanceof Error) {
          serverError = err.message;
        }
      }

      if (!delivered) {
        setStatus('error');
        setStatusMessage(
          serverError
            ? `Unable to deliver message (${serverError}). Please try again or email`
            : 'Could not reach Formspree right now. Please try again or email'
        );
        return;
      }

      setStatus('success');
      setStatusMessage('Sent success');
      resetFormFields();
    } catch {
      setStatus('error');
      setStatusMessage('Network error while sending message. Please try again or email');
    }
  };

  const inputClass = (hasError: boolean) =>
    cn(
      'min-h-11 w-full rounded-xl border bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:outline-none',
      hasError
        ? 'border-red-500 focus:border-red-500'
        : 'border-[var(--border-subtle)] focus:border-[var(--primary)]'
    );

  return (
    <form action={formspreeUrl} method="POST" onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field hidden from assistive tech & users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
          >
            {t.contact.nameLabel} <span className="text-[var(--primary)]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'contact-name-err' : undefined}
            className={inputClass(Boolean(fieldErrors.name))}
          />
          {fieldErrors.name && (
            <p id="contact-name-err" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {fieldErrors.name[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
          >
            {t.contact.emailLabel} <span className="text-[var(--primary)]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'contact-email-err' : undefined}
            className={inputClass(Boolean(fieldErrors.email))}
          />
          {fieldErrors.email && (
            <p id="contact-email-err" className="mt-1 text-xs text-red-600 dark:text-red-400">
              {fieldErrors.email[0]}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
        >
          {t.contact.subjectLabel} <span className="text-[var(--primary)]">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={
            mode === 'FREELANCE_REQUEST'
              ? 'e.g., Role-based web platform MVP'
              : 'e.g., Software Engineering role or collaboration'
          }
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? 'contact-subject-err' : undefined}
          className={inputClass(Boolean(fieldErrors.subject))}
        />
        {fieldErrors.subject && (
          <p id="contact-subject-err" className="mt-1 text-xs text-red-600 dark:text-red-400">
            {fieldErrors.subject[0]}
          </p>
        )}
      </div>

      {mode === 'FREELANCE_REQUEST' && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-budget"
              className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
            >
              Estimated Budget (Optional)
            </label>
            <select
              id="contact-budget"
              name="budgetRange"
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              className={inputClass(false)}
            >
              <option value="">Select range…</option>
              <option value="Under $1,000">Under $1,000</option>
              <option value="$1,000 – $3,000">$1,000 – $3,000</option>
              <option value="$3,000 – $7,000">$3,000 – $7,000</option>
              <option value="$7,000+">$7,000+</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-timeline"
              className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
            >
              Target Timeline (Optional)
            </label>
            <select
              id="contact-timeline"
              name="timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className={inputClass(false)}
            >
              <option value="">Select timeline…</option>
              <option value="2 – 4 weeks">2 – 4 weeks</option>
              <option value="1 – 2 months">1 – 2 months</option>
              <option value="3+ months">3+ months</option>
              <option value="Flexible">Flexible</option>
            </select>
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold text-[var(--text-primary)]"
        >
          {t.contact.messageLabel} <span className="text-[var(--primary)]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the team, technical goals, or project scope…"
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? 'contact-message-err' : undefined}
          className={inputClass(Boolean(fieldErrors.message))}
        />
        {fieldErrors.message && (
          <p id="contact-message-err" className="mt-1 text-xs text-red-600 dark:text-red-400">
            {fieldErrors.message[0]}
          </p>
        )}
      </div>

      {/* Accessible Live Region Status Feedback */}
      <div aria-live="polite" aria-atomic="true">
        {status === 'success' && (
          <div className="flex items-start gap-2.5 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-3.5 text-xs text-[var(--text-primary)]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <div>
              <p className="font-semibold">{statusMessage || 'Sent success'}</p>
            </div>
          </div>
        )}

        {status === 'error' && statusMessage && (
          <div className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-700 dark:text-red-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p className="leading-relaxed">
              {statusMessage}{' '}
              <a
                href={`mailto:melesemuche70@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Inquiry')}`}
                className="font-semibold underline"
              >
                melesemuche70@gmail.com
              </a>
            </p>
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--on-primary)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>{t.contact.sending}</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{t.contact.sendButton}</span>
          </>
        )}
      </button>
    </form>
  );
}
