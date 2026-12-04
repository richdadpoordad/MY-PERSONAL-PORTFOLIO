import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono, Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/AppProviders';
import { ScrollProgressBar } from '@/components/motion/MotionPrimitives';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Melese Muche · Fullstack Developer & Software Engineer',
    template: '%s · Melese Muche',
  },
  description:
    'Portfolio of Melese Muche — Software Engineer in Ethiopia building fullstack Next.js, TypeScript, Node.js, and PostgreSQL applications. Open to software engineering roles and remote freelance projects.',
  keywords: [
    'Melese Muche',
    'Fullstack Developer',
    'Software Engineer',
    'Next.js',
    'TypeScript',
    'PostgreSQL',
    'Prisma',
    'Ethiopia',
    'Remote Developer',
  ],
  openGraph: {
    title: 'Melese Muche · Fullstack Developer & Software Engineer',
    description:
      'Resilient fullstack web systems, role-based architectures, and modern responsive UIs.',
    type: 'website',
    locale: 'en_US',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1120' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#4F46E5]/20">
        <AppProviders>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--on-primary)]"
          >
            Skip to main content
          </a>

          <ScrollProgressBar />

          <div className="relative flex min-h-screen flex-col">
            {/* Subtle architectural backdrop */}
            <div
              aria-hidden="true"
              className="bg-architectural-grid pointer-events-none fixed inset-0 -z-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_50%_at_50%_0%,rgba(79,70,229,0.12),transparent)] dark:bg-[radial-gradient(60%_50%_at_50%_0%,rgba(6,182,212,0.14),transparent)]"
            />

            <SiteHeader />

            <main id="main-content" className="flex-1">
              {children}
            </main>

            <SiteFooter />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
