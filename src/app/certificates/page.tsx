import type { Metadata } from 'next';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import {
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { getCertificates } from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: 'Certificates',
  description:
    'Verified engineering trainings and certificates completed by Melese Muche.',
};

export default async function CertificatesPage() {
  const certificates = await getCertificates();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
      <Reveal>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
          Credentials
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Certificates & Continuous Training
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Formal trainings and technical certifications supporting my Software Engineering degree
          and fullstack development work.
        </p>
      </Reveal>

      <StaggerContainer className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert) => (
          <StaggerItem key={cert.id}>
            <SpotlightCard className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/10 text-[var(--primary)]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {cert.issuedYear}
                  </span>
                </div>

                <h2 className="mt-4 text-base font-semibold text-[var(--text-primary)]">
                  {cert.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[var(--primary)]">{cert.issuer}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
                <span className="font-mono text-[var(--text-muted)]">{cert.category}</span>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[var(--primary)] hover:underline"
                  >
                    Verify
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
