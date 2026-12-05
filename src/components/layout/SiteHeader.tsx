'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLocale } from '@/components/providers/AppProviders';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { cn } from '@/lib/utils';

const emptySubscribe = () => () => {};

export function SiteHeader() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLocale();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Resume and Projects reachable in one click from every page
  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/projects', label: t.nav.projects },
    { href: '/resume', label: t.nav.resume },
    { href: '/contact', label: t.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-[var(--border-subtle)]/50 bg-[#F8FAFC]/75 backdrop-blur-lg dark:bg-[#0B1120]/75'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6">
        {/* Left Corner: "MELESE · Software Engineer" Brand Logo */}
        <Link
          href="/"
          className="group flex min-h-11 items-center gap-2.5 rounded-lg"
          aria-label="MELESE · Software Engineer — Home"
        >
          <BrandLogo
            size="sm"
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <span className="flex flex-col leading-tight sm:flex-row sm:items-baseline sm:gap-1.5">
            <span className="font-mono text-xs font-bold tracking-wider text-[var(--text-primary)] sm:text-sm">
              MELESE
            </span>
            <span className="hidden text-xs font-medium text-[var(--primary)] sm:inline">
              · Software Engineer
            </span>
          </span>
        </Link>

        {/* Right Group: Primary Nav + Theme Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 md:mr-6 md:flex lg:mr-14 xl:mr-20"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200',
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-2.5 bottom-1 -z-10 h-[2px] rounded-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4]"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)]/70 bg-transparent text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--primary)]/50 hover:text-[var(--text-primary)]"
            aria-label={
              mounted && resolvedTheme === 'dark'
                ? 'Switch to light mode'
                : 'Switch to dark mode'
            }
          >
            {mounted && resolvedTheme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)]/70 bg-transparent text-[var(--text-muted)] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[var(--border-subtle)]/60 bg-[#F8FAFC]/95 backdrop-blur-xl md:hidden dark:bg-[#0B1120]/95"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-4"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex min-h-11 items-center justify-between rounded-xl px-4 text-sm font-medium transition-colors',
                      active
                        ? 'bg-[var(--bg-surface)] text-[var(--primary)]'
                        : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface)]/70 hover:text-[var(--text-primary)]'
                    )}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}

              <div className="mt-2 flex flex-wrap gap-2 border-t border-[var(--border-subtle)]/60 pt-3 text-xs">
                <Link href="/certificates" className="rounded-lg px-3 py-2 text-[var(--text-muted)] hover:text-[var(--primary)]">
                  {t.nav.certificates}
                </Link>
                <Link href="/services" className="rounded-lg px-3 py-2 text-[var(--text-muted)] hover:text-[var(--primary)]">
                  {t.nav.services}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
