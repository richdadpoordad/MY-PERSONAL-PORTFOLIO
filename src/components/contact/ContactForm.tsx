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

    const formspreeUrl =
      process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mjgarqnj';

    const sendViaFormspree = async (): Promise<boolean> => {
      const details = [
        `Inquiry Type: ${parsed.data.type}`,
        parsed.data.budgetRange ? `Budget Range: ${parsed.data.budgetRange}` : null,
        parsed.data.timeline ? `Timeline: ${parsed.data.timeline}` : null,
        '',
        parsed.data.message,
      ]
        .filter((line): line is string => line !== null)
        .join('\n');

      try {
        const fsRes = await fetch(formspreeUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            inquiryType: parsed.data.type,
            name: parsed.data.name,
            email: parsed.data.email,
            subject: parsed.data.subject,
            budgetRange: parsed.data.budgetRange || undefined,
            timeline: parsed.data.timeline || undefined,
            message: details,
            _replyto: parsed.data.email,
            _subject: `[Portfolio ${parsed.data.type === 'FREELANCE_REQUEST' ? 'Project Idea' : 'Contact'}] ${parsed.data.subject}`,
          }),
        });
        return fsRes.ok;
      } catch {
        return false;
      }
    };

    try {
      const apiBase = (process.env.NEXT_PUBLIC_API_URL || '').replace(/\/$/, '');
      let delivered = false;
      let persistedToDb = false;

      try {
        const res = await fetch(`${apiBase}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(parsed.data),
        });

        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          error?: string;
          fieldErrors?: Record<string, string[]>;
          emailDelivered?: boolean;
          persistedToDb?: boolean;
        };

        if (res.status === 400 || res.status === 422 || res.status === 429) {
          if (data.fieldErrors) setFieldErrors(data.fieldErrors);
          setStatus('error');
          setStatusMessage(
            data.error || 'Could not send message. Please check the form fields and try again.'
          );
          return;
        }

        if (res.ok) {
          delivered = Boolean(data.emailDelivered);
          persistedToDb = Boolean(data.persistedToDb);
        }
      } catch {
        // Fall through directly to browser Formspree endpoint
      }

      if (!delivered) {
        delivered = await sendViaFormspree();
      }

      if (!delivered && !persistedToDb) {
        setStatus('error');
        setStatusMessage(
          'Could not reach Formspree right now. Please try again or email melesemuche70@gmail.com directly.'
        );
        return;
      }

      setStatus('success');
      setStatusMessage('Sent success');
      setName('');
      setEmail('');
      setSubject(defaultSubject);
      setBudgetRange('');
      setTimeline('');
      setMessage('');
    } catch {
      setStatus('error');
      setStatusMessage('Network error while sending message. Please try again.');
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
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
