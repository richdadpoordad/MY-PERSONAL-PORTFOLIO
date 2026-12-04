import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--primary)]/30 bg-[var(--primary)]/10 text-[var(--primary)]">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        This route does not exist.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
        The page or case study you requested may have moved or been renamed. Return home or explore
        my projects.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--primary)] px-5 text-sm font-medium text-[var(--on-primary)] transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--primary)]"
        >
          View Projects
        </Link>
      </div>
    </section>
  );
}
