'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  Github,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react';
import { useLocale } from '@/components/providers/AppProviders';
import { AnimatedHeroHeading } from '@/components/home/AnimatedHeroHeading';
import {
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import type {
  ProfileDTO,
  SkillWithProjectsDTO,
  TestimonialDTO,
} from '@/types/portfolio';

interface HomeClientProps {
  profile: ProfileDTO;
  skills: SkillWithProjectsDTO[];
  testimonials: TestimonialDTO[];
}

export function HomeClient({
  profile,
  skills,
  testimonials,
}: HomeClientProps) {
  const { t } = useLocale();
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 20,
  });

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const skillGroups = [
    { key: 'FRONTEND', label: 'Frontend', items: skills.filter((s) => s.group === 'FRONTEND') },
    { key: 'BACKEND', label: 'Backend', items: skills.filter((s) => s.group === 'BACKEND') },
    { key: 'DATABASE', label: 'Database', items: skills.filter((s) => s.group === 'DATABASE') },
    {
      key: 'DEVOPS',
      label: 'DevOps & Tools',
      items: skills.filter((s) => s.group === 'DEVOPS' || s.group === 'TOOLS'),
    },
  ];

  const highlights = [
    {
      icon: GraduationCap,
      label: 'Education',
      title: 'B.S. Software Engineering',
      detail: 'Wachemo University · Strong foundation in algorithms, databases, and system design.',
    },
    {
      icon: Code2,
      label: 'Engineering Focus',
      title: 'Fullstack Web Systems',
      detail: 'TypeScript, Next.js, Node.js, PostgreSQL, Prisma, and role-based architectures.',
    },
    {
      icon: Briefcase,
      label: 'Availability',
      title: 'SWE & Remote Roles',
      detail: 'Open to full-time Software Engineering roles and remote product collaborations.',
    },
  ];

  return (
    <div className="relative overflow-hidden pb-20">
      {/* Subtle Aurora Accent Shapes Behind Intro */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 overflow-hidden">
        <div className="mx-auto max-w-5xl relative h-96">
          <div className="absolute -top-20 -left-16 h-72 w-72 rounded-full bg-[#4F46E5]/15 blur-3xl dark:bg-[#818CF8]/15" />
          <div className="absolute top-12 right-0 h-64 w-64 rounded-full bg-[#06B6D4]/15 blur-3xl dark:bg-[#22D3EE]/12" />
        </div>
      </div>

      {/* 2-COLUMN HERO: TEXT LEFT, CIRCULAR 3D PORTRAIT RIGHT */}
      <section className="mx-auto max-w-5xl px-4 pt-12 pb-16 sm:px-6 sm:pt-20 sm:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span>{profile.availabilityTxt}</span>
            </motion.div>

            {/* Animated Hero Heading: MeleseMuche + 3D Rotating Phrases */}
            <div className="mt-4">
              <AnimatedHeroHeading align="left" />
            </div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.22 }}
              className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)]"
            >
              {profile.valueStatement}
            </motion.p>

            {/* Primary 3 Actions */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/projects"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--on-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 sm:w-auto"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/resume"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--primary)] sm:w-auto"
              >
                <Download className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{t.hero.downloadCv}</span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--primary)] sm:w-auto"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.contactMe}</span>
              </Link>
            </motion.div>

            {/* Minimal Location & GitHub row */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-5 text-xs text-[var(--text-muted)]"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                {profile.location}
              </span>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors duration-200 hover:text-[var(--primary)]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                github.com/richdadpoordad
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Circular 3D Interactive Portrait */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:col-span-5"
            style={{ perspective: 900 }}
          >
            {!prefersReduced && (
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.28, 0.5, 0.28], scale: [0.97, 1.03, 0.97] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-4 -z-10 rounded-full bg-gradient-to-tr from-[#4F46E5]/30 to-[#06B6D4]/30 blur-2xl"
              />
            )}
            <motion.div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={
                prefersReduced
                  ? undefined
                  : { rotateX, rotateY, transformStyle: 'preserve-3d' }
              }
              className="relative h-60 w-60 rounded-full bg-gradient-to-tr from-[#4F46E5] to-[#06B6D4] p-[3px] shadow-2xl sm:h-76 sm:w-76"
            >
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                <Image
                  src={profile.avatarUrl}
                  alt={`${profile.fullName} — Software Engineer`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 240px, 304px"
                  className="object-cover object-top transition-transform duration-500 hover:scale-[1.05]"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PROFESSIONAL HIGHLIGHTS */}
      <section className="mx-auto max-w-5xl border-t border-[var(--border-subtle)] px-4 py-14 sm:px-6">
        <StaggerContainer className="grid gap-5 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.label}>
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-center gap-2.5 text-[var(--primary)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                      {item.label}
                    </span>
                  </div>
                  <h2 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* CLEAN SKILLS OVERVIEW */}
      <section className="mx-auto max-w-5xl border-t border-[var(--border-subtle)] px-4 py-16 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {t.sections.skillsTitle}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
                {t.sections.skillsSubtitle}
              </p>
            </div>
            <Link
              href="/skills"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--primary)] transition-opacity hover:opacity-80"
            >
              <span>{t.sections.viewAllSkills}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <Reveal key={group.key} className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <Link
                    key={skill.id}
                    href={`/projects?tech=${encodeURIComponent(skill.slug)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--primary)] hover:text-[var(--primary)]"
                  >
                    <span>{skill.name}</span>
                  </Link>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONDITIONAL TESTIMONIALS (Shown only when real ones exist) */}
      {testimonials.length > 0 && (
        <section className="mx-auto max-w-5xl border-t border-[var(--border-subtle)] px-4 py-16 sm:px-6">
          <Reveal>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Testimonials
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {testimonials.map((item) => (
              <SpotlightCard key={item.id} className="p-6">
                <blockquote className="text-sm leading-relaxed text-[var(--text-muted)]">
                  “{item.quote}”
                </blockquote>
                <p className="mt-4 text-xs font-semibold text-[var(--text-primary)]">
                  {item.authorName} ·{' '}
                  <span className="font-normal text-[var(--text-muted)]">
                    {item.authorRole}
                    {item.company ? `, ${item.company}` : ''}
                  </span>
                </p>
              </SpotlightCard>
            ))}
          </div>
        </section>
      )}

      {/* SIMPLE HIGH-CONTRAST CLOSING CTA */}
      <section className="mx-auto max-w-5xl border-t border-[var(--border-subtle)] px-4 pt-16 sm:px-6">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-lg">
              <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {t.sections.ctaTitle}
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{t.sections.ctaSubtitle}</p>
            </div>
            <div className="flex w-full flex-wrap gap-3 sm:w-auto">
              <Link
                href="/projects"
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-[var(--border-subtle)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--primary)] sm:flex-none"
              >
                {t.hero.viewProjects}
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-5 text-sm font-semibold text-[var(--on-primary)] transition-all duration-200 hover:opacity-90 sm:flex-none"
              >
                <span>{t.sections.startConversation}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
