import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Briefcase,
  Calendar,
  FileText,
  GraduationCap,
  MapPin,
  Target,
  ArrowRight,
} from 'lucide-react';
import {
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { getExperiences, getProfile } from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Melese Muche — Software Engineering background, education at Wachemo University, experience timeline, and career goals.',
};

export default async function AboutPage() {
  const [profile, experiences] = await Promise.all([getProfile(), getExperiences()]);
  const educationList = experiences.filter((e) => e.isEducation);
  const workList = experiences.filter((e) => !e.isEducation);

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
      {/* Intro Header */}
      <Reveal>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
          About Me
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Engineering with clarity, ownership, and curiosity.
        </h1>
      </Reveal>

      {/* Story + Portrait */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-7" delay={0.05}>
          <SpotlightCard className="h-full p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">My Story</h2>
            <div
              style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
              className="mt-4 space-y-4 text-base leading-[1.8] text-[var(--text-muted)] sm:text-[1.0625rem]"
            >
              {profile.bioParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-4 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                B.S. Software Engineering
              </span>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.1}>
          <SpotlightCard className="flex h-full flex-col justify-between p-6">
            <div className="relative aspect-[4/3.5] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)]">
              <Image
                src={profile.avatarUrl}
                alt={profile.fullName}
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover object-top"
              />
            </div>

            <div
              id="resume"
              className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Curriculum Vitae
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    View online resume or download PDF
                  </p>
                </div>
                <FileText className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href="/resume"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-[var(--primary)] px-4 text-xs font-semibold text-[var(--on-primary)] transition-opacity hover:opacity-90"
                >
                  <span>Open Resume</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--primary)]"
                >
                  View Projects
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>

      {/* Career Goals */}
      <Reveal className="mt-12">
        <SpotlightCard className="p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Target className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">Career Goals</h2>
          </div>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {profile.careerGoals.map((goal, idx) => (
              <li
                key={idx}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm leading-relaxed text-[var(--text-muted)]"
              >
                <span className="mb-1.5 block font-mono text-xs font-semibold text-[var(--primary)]">
                  0{idx + 1}
                </span>
                {goal}
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </Reveal>

      {/* Experience & Education Timeline */}
      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        {/* Work Experience */}
        <div>
          <Reveal>
            <div className="flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Experience</h2>
            </div>
          </Reveal>

          <StaggerContainer className="mt-6 space-y-5 border-l border-[var(--border-subtle)] pl-5">
            {workList.map((item) => (
              <StaggerItem key={item.id}>
                <SpotlightCard className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {item.role}
                      </h3>
                      <p className="text-xs font-medium text-[var(--primary)]">{item.company}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {item.periodLabel}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.description}
                  </p>

                  {item.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-muted)]">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Education */}
        <div>
          <Reveal>
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[var(--text-primary)]">Education</h2>
            </div>
          </Reveal>

          <StaggerContainer className="mt-6 space-y-5 border-l border-[var(--border-subtle)] pl-5">
            {educationList.map((edu) => (
              <StaggerItem key={edu.id}>
                <SpotlightCard className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {edu.role}
                      </h3>
                      <p className="text-xs font-medium text-[var(--primary)]">
                        {edu.company} · {edu.location}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {edu.periodLabel}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    {edu.description}
                  </p>

                  {edu.gpa && (
                    <p className="mt-3 inline-flex rounded-md border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-2.5 py-1 font-mono text-xs font-medium text-[var(--primary)]">
                      GPA: {edu.gpa}
                    </p>
                  )}

                  {edu.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--text-muted)]">
                      {edu.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </div>
  );
}
