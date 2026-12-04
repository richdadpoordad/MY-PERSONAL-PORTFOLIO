import React from 'react';
import { ArrowUpRight, GitFork, Github, Star } from 'lucide-react';
import { SpotlightCard } from '@/components/motion/MotionPrimitives';
import type { GithubSummaryDTO } from '@/lib/github';

export function GithubReposStrip({ summary }: { summary: GithubSummaryDTO }) {
  return (
    <section className="mt-16 border-t border-[var(--border-subtle)] pt-14">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
            GitHub Activity
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Recent Public Repositories
          </h2>
        </div>

        <a
          href={`https://github.com/${summary.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[var(--primary)] hover:opacity-80"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span>@{summary.username}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {summary.languages.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Languages:
          </span>
          {summary.languages.map((lang) => (
            <span
              key={lang.name}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
            >
              {lang.name} · {lang.percentage}%
            </span>
          ))}
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {summary.repos.map((repo) => (
          <SpotlightCard key={repo.id} className="flex flex-col justify-between p-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <a
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--primary)]"
                >
                  {repo.name}
                </a>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
              </div>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
                {repo.description || 'Repository on GitHub'}
              </p>
            </div>

            <div className="mt-4 flex items-center gap-4 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px] text-[var(--text-muted)]">
              {repo.language && <span>{repo.language}</span>}
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {repo.stargazersCount}
              </span>
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                {repo.forksCount}
              </span>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
