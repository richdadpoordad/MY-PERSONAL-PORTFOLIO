'use client';

import React from 'react';
import { Printer } from 'lucide-react';

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--primary)]"
    >
      <Printer className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
      <span>Print / Save PDF</span>
    </button>
  );
}
