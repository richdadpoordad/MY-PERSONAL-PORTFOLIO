import type { Metadata } from 'next';
import { Code2, LayoutDashboard, Server, CheckCircle2 } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import {
  Reveal,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Freelance fullstack web development, API architecture, and role-based dashboard engineering by Melese Muche.',
};

const SERVICE_OFFERINGS = [
  {
    icon: Code2,
    title: 'Fullstack Web Applications',
    description:
      'Responsive Next.js + TypeScript web applications engineered for performance, SEO, and long-term maintainability.',
    deliverables: [
      'App Router architecture & SSR/SSG',
      'Accessible responsive UI (WCAG AA)',
      'PostgreSQL + Prisma data layer',
    ],
  },
  {
    icon: Server,
    title: 'Backend APIs & Integrations',
    description:
      'Secure REST or Server Action APIs with schema validation, authentication flows, and third-party payment gateways.',
    deliverables: [
      'Zod input validation & rate limiting',
      'OTP / session authentication',
      'Chapa / Stripe payment webhooks',
    ],
  },
  {
    icon: LayoutDashboard,
    title: 'Role-Based Dashboards',
    description:
      'Operational portals tailored for admins, vendors, drivers, or internal teams with clean data tables and workflows.',
    deliverables: [
      'Role-based access control (RBAC)',
      'Order & inventory state management',
      'Audit logs & analytics views',
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
      <Reveal>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
          Freelance Services
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Remote product engineering for startups & teams.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Need an MVP built cleanly or an existing codebase modernized? Review my core areas
          below and submit a scoped project request.
        </p>
      </Reveal>

      <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-3">
        {SERVICE_OFFERINGS.map((service) => {
          const Icon = service.icon;
          return (
            <StaggerItem key={service.title}>
              <SpotlightCard className="flex h-full flex-col p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--primary)]/30 bg-[var(--primary)]/10 text-[var(--primary)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <Reveal delay={0.1} className="mt-14">
        <SpotlightCard className="p-6 sm:p-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
              Request a Project
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Tell me what you’re building
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Share your goals, optional timeline, and estimated budget. I will follow up with
              clarifying questions or a technical plan.
            </p>
          </div>

          <div className="mt-6">
            <ContactForm mode="FREELANCE_REQUEST" />
          </div>
        </SpotlightCard>
      </Reveal>
    </div>
  );
}
