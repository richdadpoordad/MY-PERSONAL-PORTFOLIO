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
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'Melese Muche · Software Engineer & Fullstack Developer',
    template: '%s · Melese Muche',
  },
  description:
    'Portfolio of Melese Muche — B.S. Software Engineering graduate building reliable fullstack web systems with Next.js, TypeScript, Node.js, PostgreSQL, and Prisma. Open to Software Engineering internships and full-time roles.',
  keywords: [
    'Melese Muche',
    'Software Engineer',
    'Software Engineering Intern',
    'Fullstack Developer',
    'Next.js',
    'TypeScript',
    'PostgreSQL',
    'Prisma',
    'Ethiopia',
  ],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/icon', type: 'image/png' },
      { url: '/images/logo.png', type: 'image/png' },
    ],
    apple: '/images/logo.png',
  },
  openGraph: {
    title: 'Melese Muche · Software Engineer & Fullstack Developer',
    description:
      'Fullstack systems, clean relational architectures, and accessible web interfaces built with Next.js, TypeScript, PostgreSQL, and Prisma.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Melese Muche Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Melese Muche · Software Engineer & Fullstack Developer',
    description:
      'Fullstack systems, clean relational architectures, and accessible web interfaces.',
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
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Melese Muche',
    jobTitle: 'Software Engineer',
    description:
      'Fullstack Developer specializing in Next.js, TypeScript, Node.js, PostgreSQL, and Prisma.',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Wachemo University',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    email: 'mailto:melesemuche70@gmail.com',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    sameAs: [
      'https://github.com/richdadpoordad',
      'https://www.youtube.com/@Moneyspeaks12',
      'https://www.instagram.com/melesemuche571',
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#4F46E5]/20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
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
