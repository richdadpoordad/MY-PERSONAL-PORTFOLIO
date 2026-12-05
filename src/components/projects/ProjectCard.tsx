'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { SpotlightCard } from '@/components/motion/MotionPrimitives';
import { cn, formatCategoryLabel, formatStatusLabel } from '@/lib/utils';
import type { ProjectDTO } from '@/types/portfolio';

export function ProjectCard({ project }: { project: ProjectDTO }) {
  const isDone = project.status === 'DONE';
  const prefersReduced = useReducedMotion();

  return (
    <SpotlightCard className="flex h-full flex-col">
      {/* Cover Image with Subtle Zoom on Hover (450ms) */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
      >
        {project.coverImageUrl ? (
          <motion.div
            className="relative h-full w-full"
            whileHover={prefersReduced ? undefined : { scale: 1.06 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={project.coverImageUrl}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
              className="object-cover"
            />
          </motion.div>
        ) : (
          <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[var(--text-muted)]">
            {project.title}
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120]/70 via-[#0B1120]/10 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-85"
        />
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className="rounded-md border border-white/20 bg-[#0B1120]/75 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-100 backdrop-blur-md">
            {formatCategoryLabel(project.category)}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span
            className={cn(
              'rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-md',
              isDone
                ? 'border-cyan-400/40 bg-[#0B1120]/80 text-cyan-300'
                : 'border-indigo-400/40 bg-[#0B1120]/80 text-indigo-300'
            )}
          >
            {project.statusLabel ?? formatStatusLabel(project.status)}
          </span>
        </div>
        <div className="pointer-events-none absolute right-3 bottom-3 translate-y-1.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/40 bg-[#0B1120]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300 backdrop-blur-md">
            View Case Study
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors duration-200 hover:text-[var(--primary)]"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-muted)]">
          {project.summary}
        </p>

        {/* Tech Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.skills.slice(0, 5).map((skill) => (
            <span
              key={skill.id}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
            >
              {skill.name}
            </span>
          ))}
          {project.skills.length > 5 && (
            <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
              +{project.skills.length - 5}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          <div className="flex items-center gap-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[var(--text-muted)] transition-colors duration-200 hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)]"
                aria-label={`${project.title} GitHub repository`}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Code</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-[var(--text-muted)] transition-colors duration-200 hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)]"
                aria-label={`${project.title} live demo`}
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Demo</span>
              </a>
            )}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="group/btn inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3.5 text-xs font-semibold text-[var(--on-primary)] transition-all duration-200 hover:opacity-90"
          >
            <span>Case Study</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </SpotlightCard>
  );
}
