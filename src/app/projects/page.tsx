import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { ProjectsExplorer } from '@/components/projects/ProjectsExplorer';
import { GithubReposStrip } from '@/components/projects/GithubReposStrip';
import { getProjects } from '@/lib/portfolio-data';
import { getGithubSummary } from '@/lib/github';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore fullstack case studies and GitHub repositories by Melese Muche — Agricultural Marketplace, Berry Delivery System, Social Media Dashboard, and Pharmacy Management System.',
};

export const revalidate = 60;

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ tech?: string }>;
}) {
  const [{ tech }, projects, githubSummary] = await Promise.all([
    searchParams,
    getProjects(),
    getGithubSummary(),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
      <Reveal>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
          Portfolio
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Projects & Case Studies
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Filter by technology or category and inspect each project’s architecture and database design.
        </p>
      </Reveal>

      <div className="mt-10">
        <ProjectsExplorer projects={projects} initialTech={tech ?? ''} />
      </div>

      <GithubReposStrip summary={githubSummary} />
    </div>
  );
}
