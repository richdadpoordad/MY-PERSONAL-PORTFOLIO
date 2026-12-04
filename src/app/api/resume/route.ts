import { promises as fs } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { isDatabaseConfigured, prisma } from '@/lib/db';

export async function GET(request: Request) {
  // Record privacy-friendly CV download event in Neon PostgreSQL when configured
  if (isDatabaseConfigured) {
    try {
      await prisma.analyticsEvent.create({
        data: {
          type: 'CV_DOWNLOAD',
          path: '/api/resume',
          referrer: request.headers.get('referer') || null,
        },
      });
    } catch {
      // Non-blocking analytics log
    }
  }

  const pdfPath = path.join(process.cwd(), 'public', 'cv', 'Melese-Muche-CV.pdf');
  try {
    const fileBuffer = await fs.readFile(pdfPath);
    return new NextResponse(new Uint8Array(fileBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Melese-Muche-CV.pdf"',
      },
    });
  } catch {
    // Graceful fallback to online printable resume if PDF file is not uploaded yet
    return NextResponse.redirect(new URL('/resume', request.url));
  }
}
