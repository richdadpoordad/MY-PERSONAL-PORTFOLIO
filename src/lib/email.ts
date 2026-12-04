export interface SendEmailPayload {
  fromName: string;
  fromEmail: string;
  subject: string;
  message: string;
  type: 'GENERAL' | 'FREELANCE_REQUEST';
  budgetRange?: string;
  timeline?: string;
}

export interface EmailDeliveryResult {
  delivered: boolean;
  provider: 'formspree' | 'resend' | 'none';
  error?: string;
}

const DEFAULT_FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjgarqnj';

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

  // 1. Use Resend if configured
  if (apiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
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
        return { delivered: true, provider: 'resend' };
      }
    } catch {
      // Fall through to Formspree
    }
  }

  // 2. Deliver via Formspree
  if (formspreeEndpoint) {
    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.fromName,
          email: payload.fromEmail,
          subject: payload.subject,
          message: lines.join('\n'),
          _replyto: payload.fromEmail,
          _subject: `Portfolio Contact: ${payload.subject}`,
        }),
      });

      if (!response.ok) {
        const errText = await response.text();
        return { delivered: false, provider: 'formspree', error: errText };
      }

      return { delivered: true, provider: 'formspree' };
    } catch (error) {
      return {
        delivered: false,
        provider: 'formspree',
        error: error instanceof Error ? error.message : 'Unknown Formspree error',
      };
    }
  }

  return { delivered: false, provider: 'none' };
}
