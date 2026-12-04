import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Database,
  Layers,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { getSkillsWithProjects } from '@/lib/portfolio-data';
import type { SkillGroup } from '@/types/portfolio';

export const metadata: Metadata = {
  title: 'Skills',
  description:
    'Technical skills grouped by Frontend, Backend, Database, DevOps, and Tools — each directly linked to real projects.',
};

const GROUP_META: Array<{
  key: SkillGroup;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    key: 'FRONTEND',
    title: 'Frontend Engineering',
    subtitle: 'Accessible, responsive, strongly typed user interfaces.',
    icon: Layers,
  },
  {
    key: 'BACKEND',
    title: 'Backend & APIs',
    subtitle: 'Validation, auth flows, role guards, and payment integrations.',
    icon: Server,
  },
  {
    key: 'DATABASE',
    title: 'Database & ORM',
    subtitle: 'Relational modeling, migrations, and transactional integrity.',
    icon: Database,
  },
  {
    key: 'DEVOPS',
    title: 'DevOps & Deployment',
    subtitle: 'CI workflows, containerization, and edge/serverless hosting.',
    icon: Terminal,
  },
  {
    key: 'TOOLS',
    title: 'Engineering Tools',
    subtitle: 'Version control, UI architecture, and collaborative workflows.',
    icon: Wrench,
  },
];

export default async function SkillsPage() {
  const skills = await getSkillsWithProjects();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
      <Reveal>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
          Skill Matrix
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Tools backed by shipped systems.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Instead of arbitrary percentage bars, every technology below links directly to the
          case studies and codebases where it was applied.
        </p>
      </Reveal>

      <StaggerContainer className="mt-12 space-y-8">
        {GROUP_META.map((group) => {
          const Icon = group.icon;
          const groupSkills = skills.filter((s) => s.group === group.key);
          if (groupSkills.length === 0) return null;

          return (
            <StaggerItem key={group.key}>
              <SpotlightCard className="p-6 sm:p-8">
                <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/10 text-[var(--primary)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                        {group.title}
                      </h2>
                      <p className="text-xs text-[var(--text-muted)]">{group.subtitle}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {groupSkills.length} technologies
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {groupSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={`/projects?tech=${encodeURIComponent(skill.slug)}`}
                          className="font-mono text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--primary)]"
                        >
                          {skill.name}
                        </Link>
                        <Link
                          href={`/projects?tech=${encodeURIComponent(skill.slug)}`}
                          className="text-xs text-[var(--text-muted)] hover:text-[var(--primary)]"
                          aria-label={`Filter projects by ${skill.name}`}
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>

                      <div className="mt-3 space-y-1.5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          Used in
                        </p>
                        {skill.projects.length === 0 ? (
                          <p className="text-xs text-[var(--text-muted)]">Core toolkit</p>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {skill.projects.map((proj) => (
                              <Link
                                key={proj.id}
                                href={`/projects/${proj.slug}`}
                                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                              >
                                {proj.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </div>
  );
}
