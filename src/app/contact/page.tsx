import type { Metadata } from 'next';
import { Github, Linkedin, Mail, MapPin, Youtube, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import { CopyEmailButton } from '@/components/contact/CopyEmailButton';
import { Reveal, SpotlightCard } from '@/components/motion/MotionPrimitives';
import { getProfile } from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Melese Muche for Software Engineering jobs, internships, or collaborations via Formspree or direct email.',
};

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
      <Reveal>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
          Contact
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Let’s connect.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Applying for Software Engineering internships and full-time roles at Google and
          engineering teams worldwide. Send a message below or copy my email in one click.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left Info Column */}
        <Reveal className="space-y-5 lg:col-span-5" delay={0.05}>
          <SpotlightCard className="p-6">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Direct Channels
            </h2>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-w-0 items-center gap-2.5 text-[var(--text-primary)] transition-colors hover:text-[var(--primary)]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span className="truncate font-mono text-xs sm:text-sm">{profile.email}</span>
                </a>
                <CopyEmailButton email={profile.email} />
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-[var(--text-primary)]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span className="text-xs sm:text-sm">{profile.location}</span>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard className="p-6">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Social Profiles
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {profile.linkedinUrl ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 font-mono text-xs text-[var(--text-muted)]">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  [LinkedIn URL placeholder]
                </span>
              )}

              {profile.youtubeUrl && (
                <a
                  href={profile.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
                >
                  <Youtube className="h-4 w-4" aria-hidden="true" />
                  YouTube
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
              <ShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Delivered via Formspree with Zod validation, honeypot spam protection, and rate limiting.</span>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Right Form Column */}
        <Reveal className="lg:col-span-7" delay={0.1}>
          <SpotlightCard className="p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              Send a Message
            </h2>
            <p className="mt-1 mb-6 text-xs text-[var(--text-muted)]">
              All fields marked with * are required.
            </p>
            <ContactForm mode="GENERAL" />
          </SpotlightCard>
        </Reveal>
      </div>
    </div>
  );
}
