import { promises as fs } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { RESUME_VERSIONS_DATA } from '@/data/resumes';
import { buildPortfolioResumePdf } from '@/lib/pdf-resume';

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const version = RESUME_VERSIONS_DATA.find((item) => item.slug === slug);

  if (!version) {
    return NextResponse.json({ error: 'Resume version not found.' }, { status: 404 });
  }

  const customPdfPath = path.join(process.cwd(), 'public', 'resumes', version.pdfFileName);
  let fileBuffer: Buffer;

  try {
    fileBuffer = await fs.readFile(customPdfPath);
  } catch {
    fileBuffer = buildPortfolioResumePdf(version);
  }

  return new NextResponse(new Uint8Array(fileBuffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${version.pdfFileName}"`,
      'Cache-Control': 'public, max-age=300',
    },
  });
}
