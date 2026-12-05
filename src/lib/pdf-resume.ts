import { EXPERIENCES_DATA, PROFILE_DATA } from '@/data/profile';
import { PROJECTS_DATA } from '@/data/projects';
import type { PublicResumeVersion } from '@/data/resumes';
import { SKILLS_DATA } from '@/data/skills';

function sanitizeAscii(text: string): string {
  return text
    .replace(/[–—]/g, '-')
    .replace(/·/g, '|')
    .replace(/[“”]/g, '"')
    .replace(/[’]/g, "'")
    .replace(/[^\x20-\x7E]/g, ' ');
}

function escapePdfString(text: string): string {
  return sanitizeAscii(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLines(text: string, maxChars = 86): string[] {
  const words = sanitizeAscii(text).trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Builds a clean, valid single-page PDF-1.4 document strictly from verified portfolio data
 * so the Download PDF button works immediately even before a custom PDF is added to public/resumes/.
 */
export function buildPortfolioResumePdf(version: PublicResumeVersion): Buffer {
  const lines: Array<{ text: string; size: number; bold?: boolean }> = [];

  lines.push({ text: `${PROFILE_DATA.fullName} - ${version.title}`, size: 15, bold: true });
  lines.push({ text: `${PROFILE_DATA.title} | ${PROFILE_DATA.location}`, size: 10 });
  lines.push({
    text: `Email: ${PROFILE_DATA.email} | GitHub: ${PROFILE_DATA.githubUrl}`,
    size: 9.5,
  });
  if (PROFILE_DATA.linkedinUrl) {
    lines.push({ text: `LinkedIn: ${PROFILE_DATA.linkedinUrl}`, size: 9.5 });
  }
  lines.push({ text: '', size: 8 });

  lines.push({ text: 'ROLE FOCUS', size: 11, bold: true });
  for (const l of wrapLines(`${version.targetRole} (${version.updatedAt})`)) {
    lines.push({ text: l, size: 9.5 });
  }
  for (const l of wrapLines(version.previewSummary)) {
    lines.push({ text: l, size: 9.5 });
  }
  lines.push({ text: '', size: 8 });

  lines.push({ text: 'KEY HIGHLIGHTS', size: 11, bold: true });
  for (const h of version.highlights) {
    for (const l of wrapLines(`- ${h}`, 84)) {
      lines.push({ text: l, size: 9.5 });
    }
  }
  lines.push({ text: '', size: 8 });

  lines.push({ text: 'SKILLS', size: 11, bold: true });
  for (const group of ['FRONTEND', 'BACKEND', 'DATABASE', 'TOOLS'] as const) {
    const names = SKILLS_DATA.filter((s) => s.group === group)
      .map((s) => s.name)
      .join(', ');
    if (names) {
      for (const l of wrapLines(`${group}: ${names}`, 84)) {
        lines.push({ text: l, size: 9.5 });
      }
    }
  }
  lines.push({ text: '', size: 8 });

  lines.push({ text: 'PROJECTS', size: 11, bold: true });
  for (const p of PROJECTS_DATA) {
    lines.push({
      text: `${p.title}${p.repoUrl ? ` (${p.repoUrl})` : ''}`,
      size: 10,
      bold: true,
    });
    for (const l of wrapLines(p.summary, 84)) {
      lines.push({ text: l, size: 9.5 });
    }
  }
  lines.push({ text: '', size: 8 });

  lines.push({ text: 'EDUCATION & EXPERIENCE', size: 11, bold: true });
  for (const exp of EXPERIENCES_DATA) {
    lines.push({
      text: `${exp.role} | ${exp.company} (${exp.periodLabel})`,
      size: 10,
      bold: true,
    });
    for (const l of wrapLines(exp.description, 84)) {
      lines.push({ text: l, size: 9.5 });
    }
  }

  // Render content stream positioned from top y=750 down to y=50
  const commands: string[] = ['BT'];
  let y = 752;
  for (const item of lines) {
    if (y < 48) break;
    if (!item.text) {
      y -= 8;
      continue;
    }
    const fontKey = item.bold ? '/F2' : '/F1';
    commands.push(`${fontKey} ${item.size} Tf`);
    commands.push(`1 0 0 1 50 ${y} Tm`);
    commands.push(`(${escapePdfString(item.text)}) Tj`);
    y -= item.size + 4.5;
  }
  commands.push('ET');
  const stream = commands.join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(stream, 'ascii')} >>\nstream\n${stream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'ascii'));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, 'ascii');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, 'ascii');
}
