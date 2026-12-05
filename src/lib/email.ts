export interface SendEmailPayload {
  fromName: string;
  fromEmail: string;
  subject: string;
  message: string;
  type: 'GENERAL' | 'FREELANCE_REQUEST';
  budgetRange?: string;
  timeline?: string;
  requestOrigin?: string;
  skipFormspree?: boolean;
}

export interface EmailDeliveryResult {
  delivered: boolean;
  provider: 'formspree' | 'formspree-client' | 'resend' | 'none';
  error?: string;
}

const DEFAULT_FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjgarqnj';
const REQUEST_TIMEOUT_MS = 10_000;

function resolveOriginHeaders(requestOrigin?: string): Record<string, string> {
  const candidate =
    requestOrigin?.trim() || process.env.NEXT_PUBLIC_SITE_URL?.trim() || '';
  if (!candidate) return {};

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return {
        Origin: parsed.origin,
        Referer: candidate,
      };
    }
  } catch {
    // Ignore malformed origin values
  }
  return {};
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = REQUEST_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function sendPortfolioEmail(
  payload: SendEmailPayload
): Promise<EmailDeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'melesemuche70@gmail.com';
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio <onboarding@resend.dev>';
  const formspreeEndpoint =
    process.env.FORMSPREE_ENDPOINT?.trim() || DEFAULT_FORMSPREE_ENDPOINT;

  const lines = [
    `Inquiry Type: ${payload.type}`,
    `From: ${payload.fromName} <${payload.fromEmail}>`,
    payload.budgetRange ? `Budget Range: ${payload.budgetRange}` : null,
    payload.timeline ? `Timeline: ${payload.timeline}` : null,
    '',
    payload.message,
  ].filter((line): line is string => line !== null);

  let formspreeDelivered = false;
  let resendDelivered = false;
  let lastError: string | undefined;

  // 1. Deliver via Formspree unless the browser already delivered directly
  if (!payload.skipFormspree && formspreeEndpoint) {
    try {
      const originHeaders = resolveOriginHeaders(payload.requestOrigin);
      const response = await fetchWithTimeout(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'User-Agent': 'MelesePortfolio-Contact/1.0',
          ...originHeaders,
        },
        body: JSON.stringify({
          inquiryType: payload.type,
          name: payload.fromName,
          email: payload.fromEmail,
          subject: payload.subject,
          ...(payload.budgetRange ? { budgetRange: payload.budgetRange } : {}),
          ...(payload.timeline ? { timeline: payload.timeline } : {}),
          message: lines.join('\n'),
          _subject: `[Portfolio ${payload.type === 'FREELANCE_REQUEST' ? 'Project Idea' : 'Contact'}] ${payload.subject}`,
        }),
      });

      const rawText = await response.text();
      let parsed:
        | { ok?: boolean; error?: string; errors?: Array<{ message?: string }> }
        | null = null;
      try {
        parsed = rawText ? JSON.parse(rawText) : null;
      } catch {
        parsed = null;
      }

      if (response.ok && parsed?.ok !== false) {
        formspreeDelivered = true;
      } else {
        lastError =
          parsed?.errors?.map((err) => err.message).filter(Boolean).join(' ') ||
          parsed?.error ||
          rawText ||
          `Formspree returned HTTP ${response.status}`;
      }
    } catch (error) {
      lastError =
        error instanceof Error ? error.message : 'Unknown Formspree delivery error';
    }
  }

  // 2. Optional Resend backup when RESEND_API_KEY is configured
  if (apiKey) {
    try {
      const response = await fetchWithTimeout('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: payload.fromEmail,
          subject: `[Portfolio ${payload.type === 'FREELANCE_REQUEST' ? 'Project Request' : 'Contact'}] ${payload.subject}`,
          text: lines.join('\n'),
        }),
      });

      if (response.ok) {
        resendDelivered = true;
      } else if (!formspreeDelivered && !lastError) {
        lastError = `Resend returned HTTP ${response.status}`;
      }
    } catch (error) {
      if (!formspreeDelivered && !lastError) {
        lastError = error instanceof Error ? error.message : 'Resend delivery failed';
      }
    }
  }

  if (payload.skipFormspree) {
    return {
      delivered: true,
      provider: resendDelivered ? 'resend' : 'formspree-client',
    };
  }

  if (formspreeDelivered) {
    return { delivered: true, provider: 'formspree' };
  }

  if (resendDelivered) {
    return { delivered: true, provider: 'resend' };
  }

  return {
    delivered: false,
    provider: formspreeEndpoint ? 'formspree' : 'none',
    error: lastError,
  };
}
