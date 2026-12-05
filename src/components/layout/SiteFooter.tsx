'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Instagram, Linkedin, Mail, Youtube, MapPin } from 'lucide-react';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { DEFAULT_PROFILE } from '@/lib/data/default-portfolio';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:px-6">
        {/* Top Row: Brand + Horizontal Social Links */}
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <BrandLogo size="md" />
            <div>
              <p className="font-mono text-sm font-bold tracking-wider text-[var(--text-primary)]">
                MELESE <span className="font-normal text-[var(--primary)]">· Software Engineer</span>
              </p>
              <p className="text-xs text-[var(--text-muted)]">{DEFAULT_PROFILE.title}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={DEFAULT_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            {DEFAULT_PROFILE.linkedinUrl && (
              <a
                href={DEFAULT_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
            )}
            <a
              href={DEFAULT_PROFILE.youtubeUrl || 'https://www.youtube.com/@Moneyspeaks12'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <Youtube className="h-4 w-4" aria-hidden="true" />
              YouTube
            </a>
            <a
              href="https://www.instagram.com/melesemuche571"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Instagram
            </a>
            <a
              href={`mailto:${DEFAULT_PROFILE.email}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        {/* Bottom Row: Quick Links, Location & Copyright */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© {year} {DEFAULT_PROFILE.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about" className="transition-colors hover:text-[var(--primary)]">
              About
            </Link>
            <Link href="/projects" className="transition-colors hover:text-[var(--primary)]">
              Projects
            </Link>
            <Link href="/resume" className="transition-colors hover:text-[var(--primary)]">
              Resume
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[var(--primary)]">
              Contact
            </Link>
            <p className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              {DEFAULT_PROFILE.location}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
