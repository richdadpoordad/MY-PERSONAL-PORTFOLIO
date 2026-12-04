'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { cn, formatCategoryLabel } from '@/lib/utils';
import type { ProjectCategory, ProjectDTO } from '@/types/portfolio';

interface ProjectsExplorerProps {
  projects: ProjectDTO[];
  initialTech?: string;
}

const CATEGORIES: Array<'ALL' | ProjectCategory> = [
  'ALL',
  'FULLSTACK',
  'FRONTEND',
  'BACKEND',
  'MOBILE',
  'TOOLS',
];

export function ProjectsExplorer({ projects, initialTech = '' }: ProjectsExplorerProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'ALL' | ProjectCategory>('ALL');
  const [selectedTech, setSelectedTech] = useState(initialTech);
  const prefersReduced = useReducedMotion();

  const availableTechs = useMemo(() => {
    const map = new Map<string, string>();
    for (const project of projects) {
      for (const skill of project.skills) {
        map.set(skill.slug, skill.name);
      }
    }
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [projects]);

  const availableCategories = useMemo(() => {
    const present = new Set(projects.map((p) => p.category));
    return CATEGORIES.filter((cat) => cat === 'ALL' || present.has(cat));
  }, [projects]);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (category !== 'ALL' && project.category !== category) return false;
      if (
        selectedTech &&
        !project.skills.some((s) => s.slug.toLowerCase() === selectedTech.toLowerCase())
      ) {
        return false;
      }
      if (!normalizedQuery) return true;

      const haystack = [
        project.title,
        project.summary,
        ...project.skills.map((s) => s.name),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [projects, category, selectedTech, query]);

  const clearFilters = () => {
    setQuery('');
    setCategory('ALL');
    setSelectedTech('');
  };

  return (
    <div>
      {/* Search + Category Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <label htmlFor="project-search" className="sr-only">
              Search projects by name or technology
            </label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects by title, feature, or stack..."
              className="min-h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  'min-h-11 rounded-xl px-3.5 text-xs font-semibold transition-colors',
                  category === cat
                    ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] hover:border-[var(--primary)] hover:text-[var(--text-primary)]'
                )}
                aria-pressed={category === cat}
              >
                {cat === 'ALL' ? 'All' : formatCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* Technology Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
            Tech:
          </span>
          {availableTechs.map((tech) => {
            const active = selectedTech.toLowerCase() === tech.slug.toLowerCase();
            return (
              <button
                key={tech.slug}
                type="button"
                onClick={() => setSelectedTech(active ? '' : tech.slug)}
                className={cn(
                  'min-h-9 rounded-lg border px-2.5 font-mono text-xs transition-colors',
                  active
                    ? 'border-[var(--primary)] bg-[var(--primary)]/12 font-semibold text-[var(--primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] hover:border-[var(--primary)] hover:text-[var(--text-primary)]'
                )}
                aria-pressed={active}
              >
                {tech.name}
              </button>
            );
          })}

          {(query || category !== 'ALL' || selectedTech) && (
            <button
              type="button"
              onClick={clearFilters}
              className="ml-auto inline-flex min-h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-[var(--border-subtle)] p-10 text-center">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            No matching projects found for the active filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-[var(--primary)] px-4 text-xs font-semibold text-[var(--on-primary)] hover:opacity-90"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <motion.div
          layout={!prefersReduced}
          className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
