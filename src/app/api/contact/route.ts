import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validations/contact';
import { checkRateLimit } from '@/lib/rate-limit';
import { isDatabaseConfigured, prisma } from '@/lib/db';
import { sendPortfolioEmail } from '@/lib/email';

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function hashIp(ip: string): string {
  return createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

export async function OPTIONS() {
  const allowedOrigin = process.env.ALLOWED_ORIGIN?.trim() || '*';
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(`contact:${ip}`, 5, 15 * 60 * 1000);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: 'Too many requests. Please wait a few minutes before sending another message.',
        },
        {
          status: 429,
          headers: {
            'Retry-After': String(Math.max(1, Math.ceil((rate.resetAt - Date.now()) / 1000))),
          },
        }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid JSON request payload.' }, { status: 400 });
    }

    // Honeypot spam check: silently accept bots without storing or emailing
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: 'filtered' }, { status: 200 });
    }

    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Validation failed. Please check the highlighted fields.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const skipFormspree =
      (body as { skipFormspree?: unknown }).skipFormspree === true;
    const requestOrigin =
      request.headers.get('origin') ||
      request.headers.get('referer') ||
      process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
      undefined;
    let savedId: string | null = null;

    if (isDatabaseConfigured) {
      try {
        const record = await prisma.contactMessage.create({
          data: {
            type: data.type,
            name: data.name,
            email: data.email,
            subject: data.subject,
            message: data.message,
            budgetRange: data.budgetRange || null,
            timeline: data.timeline || null,
            ipHash: hashIp(ip),
          },
          select: { id: true },
        });
        savedId = record.id;
      } catch (dbErr) {
        console.warn('Database unavailable while saving contact message:', dbErr);
      }
    }

    const emailResult = await sendPortfolioEmail({
      type: data.type,
      fromName: data.name,
      fromEmail: data.email,
      subject: data.subject,
      message: data.message,
      budgetRange: data.budgetRange,
      timeline: data.timeline,
      requestOrigin,
      skipFormspree,
    });

    if (!emailResult.delivered) {
      return NextResponse.json(
        {
          ok: false,
          id: savedId ?? null,
          emailDelivered: false,
          emailProvider: emailResult.provider,
          persistedToDb: Boolean(savedId),
          error:
            emailResult.error ||
            'Could not deliver your message via Formspree. Please try again or email directly.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: savedId ?? 'received',
        emailDelivered: true,
        emailProvider: emailResult.provider,
        persistedToDb: Boolean(savedId),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/contact error:', error);
    return NextResponse.json(
      { error: 'Unable to process your message right now. Please email directly.' },
      { status: 500 }
    );
  }
}
