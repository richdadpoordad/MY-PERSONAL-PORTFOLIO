import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  ExternalLink,
  Github,
  Layers,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { ArchitectureDiagram } from '@/components/projects/ArchitectureDiagram';
import { Reveal, SpotlightCard } from '@/components/motion/MotionPrimitives';
import { getProjectBySlug, getProjects } from '@/lib/portfolio-data';
import { cn, formatCategoryLabel, formatStatusLabel } from '@/lib/utils';

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} · Case Study`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await getProjects();
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? projects[currentIndex] : null;

  if (!project) {
    notFound();
  }

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const isDone = project.status === 'DONE';

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <Reveal>
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--primary)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all projects
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--text-primary)]">
            {formatCategoryLabel(project.category)}
          </span>
          <span
            className={cn(
              'rounded-md border px-2.5 py-1 font-mono text-xs font-medium',
              isDone
                ? 'border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[var(--accent)]'
                : 'border-[var(--primary)]/40 bg-[var(--primary)]/10 text-[var(--primary)]'
            )}
          >
            {project.statusLabel ?? formatStatusLabel(project.status)}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          {project.summary}
        </p>

        {/* Action Links */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--primary)] px-5 text-xs font-semibold text-[var(--on-primary)] transition-opacity hover:opacity-90"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              View GitHub Repository
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 font-mono text-xs text-[var(--text-muted)]">
              <Github className="h-4 w-4" aria-hidden="true" />
              [GitHub repository URL placeholder]
            </span>
          )}
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--primary)]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Open Live Demo
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 font-mono text-xs text-[var(--text-muted)]">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              [Live demo URL placeholder]
            </span>
          )}
        </div>

        {/* Tech Stack Badges */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.skills.map((skill) => (
            <Link
              key={skill.id}
              href={`/projects?tech=${encodeURIComponent(skill.slug)}`}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              {skill.name}
            </Link>
          ))}
        </div>
      </Reveal>

      {/* Cover Screenshot */}
      {project.coverImageUrl && (
        <Reveal delay={0.08} className="mt-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <Image
              src={project.coverImageUrl}
              alt={`${project.title} screenshot`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </div>
        </Reveal>
      )}

      {/* Additional Screenshots Grid */}
      {project.screenshots.length > 1 && (
        <Reveal delay={0.09} className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {project.screenshots.slice(1).map((shot, idx) => (
              <div
                key={`${shot}-${idx}`}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              >
                <Image
                  src={shot}
                  alt={`${project.title} screenshot ${idx + 2}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 460px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Reveal>
      )}

      {/* Problem & Role */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Reveal delay={0.1}>
          <SpotlightCard className="h-full p-6">
            <div className="flex items-center gap-2 text-[var(--primary)]">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider">
                Problem
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.problem}
            </p>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.12}>
          <SpotlightCard className="h-full p-6">
            <div className="flex items-center gap-2 text-[var(--primary)]">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider">
                My Role
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.myRole}
            </p>
          </SpotlightCard>
        </Reveal>
      </div>

      {/* System Architecture Diagram */}
      <Reveal delay={0.14} className="mt-8">
        <SpotlightCard className="p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2 text-[var(--primary)]">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider">
              System Architecture
            </h2>
          </div>
          <ArchitectureDiagram
            nodes={project.architectureNodes}
            summary={project.architectureMd}
          />
        </SpotlightCard>
      </Reveal>

      {/* Features & Database Design */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Reveal delay={0.16}>
          <SpotlightCard className="h-full p-6">
            <div className="flex items-center gap-2 text-[var(--primary)]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider">
                Features
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-muted)]">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.18}>
          <SpotlightCard className="h-full p-6">
            <div className="flex items-center gap-2 text-[var(--primary)]">
              <Database className="h-4 w-4" aria-hidden="true" />
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider">
                Database Design
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.databaseDesign}
            </p>
          </SpotlightCard>
        </Reveal>
      </div>

      {/* Challenges, Solutions & Results */}
      <Reveal delay={0.2} className="mt-8">
        <SpotlightCard className="p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[var(--primary)]">
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider">
              Challenges, Solutions & Results
            </h2>
          </div>

          <div className="mt-5 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">Challenges</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.challenges}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">Solutions</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.solutions}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">Results</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.results}
              </p>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>

      {/* Previous / Next Case Study Navigation */}
      {(prevProject || nextProject) && (
        <nav
          aria-label="Case study navigation"
          className="mt-10 flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 sm:flex-row"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 transition-colors hover:border-[var(--primary)]"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                ← Previous Case Study
              </span>
              <span className="mt-1 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)]">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-end rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 text-right transition-colors hover:border-[var(--primary)]"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Next Case Study →
              </span>
              <span className="mt-1 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)]">
                {nextProject.title}
              </span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
