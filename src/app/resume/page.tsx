import type { Metadata } from 'next';
import Link from 'next/link';
import { Github, Mail, MapPin } from 'lucide-react';
import { PrintResumeButton } from '@/components/resume/PrintResumeButton';
import { ResumeVersionsClient } from '@/components/resume/ResumeVersionsClient';
import { Reveal } from '@/components/motion/MotionPrimitives';
import {
  getCertificates,
  getExperiences,
  getProfile,
  getProjects,
  getSkillsWithProjects,
} from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'Resume',
  description:
    'Public resume versions (Software Engineer & Fullstack Developer), inline preview, printable CV, and direct PDF download for Melese Muche.',
};

export default async function ResumePage() {
  const [profile, experiences, projects, skills, certificates] = await Promise.all([
    getProfile(),
    getExperiences(),
    getProjects(),
    getSkillsWithProjects(),
    getCertificates(),
  ]);

  const work = experiences.filter((e) => !e.isEducation);
  const education = experiences.filter((e) => e.isEducation);

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      {/* Header Actions */}
      <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center print:hidden">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
            Curriculum Vitae
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Resume Versions
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Preview tailored resume versions or download a PDF immediately — no login required.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <PrintResumeButton />
        </div>
      </Reveal>

      {/* Resume Version Cards */}
      <div className="mt-8 print:hidden">
        <ResumeVersionsClient profile={profile} />
      </div>

      {/* Online Overview Sheet */}
      <Reveal delay={0.08}>
        <article className="mt-10 space-y-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 print:mt-0 print:border-none print:p-0">
          <header className="border-b border-[var(--border-subtle)] pb-6">
            <h2 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {profile.fullName}
            </h2>
            <p className="mt-1 text-base font-medium text-[var(--primary)]">{profile.title}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {profile.location}
              </span>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1 hover:underline">
                <Mail className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {profile.email}
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                <Github className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                github.com/richdadpoordad
              </a>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              {profile.valueStatement}
            </p>
          </header>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
              Technical Skills
            </h3>
            <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {(['FRONTEND', 'BACKEND', 'DATABASE', 'TOOLS'] as const).map((group) => {
                const names = skills
                  .filter((s) =>
                    group === 'TOOLS'
                      ? s.group === 'TOOLS' || s.group === 'DEVOPS'
                      : s.group === group
                  )
                  .map((s) => s.name)
                  .join(' · ');
                return (
                  <p key={group} className="text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--text-primary)]">{group}: </span>
                    <span className="text-xs">{names}</span>
                  </p>
                );
              })}
            </div>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
              Key Projects
            </h3>
            <div className="mt-3 space-y-4">
              {projects.map((project) => (
                <div key={project.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--primary)]"
                    >
                      {project.title}
                    </Link>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {project.skills.slice(0, 5).map((s) => s.name).join(' · ')}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    {project.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
              Experience
            </h3>
            <div className="mt-3 space-y-4">
              {work.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {exp.role} ·{' '}
                      <span className="font-normal text-[var(--text-muted)]">{exp.company}</span>
                    </p>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {exp.periodLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                Education
              </h3>
              {education.map((edu) => (
                <div key={edu.id} className="mt-2">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{edu.role}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {edu.company} · {edu.periodLabel}
                  </p>
                  {edu.gpa && (
                    <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">GPA: {edu.gpa}</p>
                  )}
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                Certifications
              </h3>
              <ul className="mt-2 space-y-1 text-xs text-[var(--text-muted)]">
                {certificates.map((cert) => (
                  <li key={cert.id}>
                    <span className="font-medium text-[var(--text-primary)]">{cert.title}</span> —{' '}
                    {cert.issuer} ({cert.issuedYear})
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      </Reveal>
    </div>
  );
}
