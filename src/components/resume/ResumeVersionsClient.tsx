'use client';

import React, { useState } from 'react';
import { Calendar, Download, Eye, FileText } from 'lucide-react';
import { Reveal, SpotlightCard } from '@/components/motion/MotionPrimitives';
import { RESUME_VERSIONS_DATA } from '@/data/resumes';
import type { ProfileDTO } from '@/types/portfolio';

export function ResumeVersionsClient({ profile }: { profile: ProfileDTO }) {
  const [previewSlug, setPreviewSlug] = useState<string | null>(RESUME_VERSIONS_DATA[0].slug);

  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2">
        {RESUME_VERSIONS_DATA.map((item) => {
          const isPreviewing = previewSlug === item.slug;
          return (
            <Reveal key={item.slug}>
              <SpotlightCard className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/10 text-[var(--primary)]">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                      PDF
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{item.targetRole}</p>

                  <div className="mt-4 flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                    <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>Updated: {item.updatedAt}</span>
                  </div>

                  {isPreviewing && (
                    <div className="mt-4 space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-xs text-[var(--text-muted)]">
                      <p className="leading-relaxed text-[var(--text-primary)]">
                        {item.previewSummary}
                      </p>
                      <ul className="space-y-1.5">
                        {item.highlights.map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => setPreviewSlug(isPreviewing ? null : item.slug)}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--primary)]"
                  >
                    <Eye className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>{isPreviewing ? 'Hide Preview' : 'Preview'}</span>
                  </button>

                  <a
                    href={item.downloadUrl}
                    download={item.pdfFileName}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 text-xs font-semibold text-[var(--on-primary)] transition-opacity hover:opacity-90"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <p className="text-xs text-[var(--text-muted)]">
        Public one-click PDF downloads for <span className="font-medium text-[var(--text-primary)]">{profile.fullName}</span>.
        To serve a custom formatted PDF design, place matching files in{' '}
        <code className="font-mono">public/resumes/</code>.
      </p>
    </div>
  );
}
