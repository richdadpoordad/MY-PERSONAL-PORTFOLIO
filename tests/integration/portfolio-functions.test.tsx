import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { GET as getHealth } from '@/app/api/health/route';
import { GET as getProjectsRoute } from '@/app/api/projects/route';
import { GET as getProjectBySlugRoute } from '@/app/api/projects/[slug]/route';
import { GET as getGithubRoute } from '@/app/api/github/route';
import { GET as getResumeRoute } from '@/app/api/resume/route';
import { GET as getResumeVersionPdf } from '@/app/api/resumes/[slug]/route';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { HomeClient } from '@/components/home/HomeClient';
import NotFound from '@/app/not-found';
import {
  DEFAULT_PROFILE,
  DEFAULT_SKILLS,
  DEFAULT_TESTIMONIALS,
} from '@/lib/data/default-portfolio';

const setThemeMock = vi.fn();

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

vi.mock('next-themes', () => ({
  useTheme: () => ({
    resolvedTheme: 'light',
    setTheme: setThemeMock,
  }),
}));

beforeEach(() => {
  setThemeMock.mockClear();
  if (!('IntersectionObserver' in globalThis)) {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      }
    );
  }
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Public API routes & SEO metadata', () => {
  it('GET /api/health returns ok status', async () => {
    const res = await getHealth();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.status).toBe('ok');
    expect(typeof body.timestamp).toBe('string');
  });

  it('GET /api/projects returns Agricultural Marketplace and Berry Delivery System', async () => {
    const res = await getProjectsRoute();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body.projects)).toBe(true);
    expect(body.projects.map((p: { slug: string }) => p.slug)).toEqual([
      'agricultural-marketplace',
      'berry-delivery-system',
    ]);

    const singleRes = await getProjectBySlugRoute(
      new Request('http://localhost:3000/api/projects/berry-delivery-system'),
      { params: Promise.resolve({ slug: 'berry-delivery-system' }) }
    );
    expect(singleRes.status).toBe(200);
    const singleBody = await singleRes.json();
    expect(singleBody.project.slug).toBe('berry-delivery-system');
  });

  it('GET /api/github returns valid fallback GitHub summary when GitHub API is unreachable', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new Error('Offline in sandbox'))
    );
    const res = await getGithubRoute();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.username).toBe('richdadpoordad');
    expect(Array.isArray(body.repos)).toBe(true);
  });

  it('GET /api/resumes/[slug] downloads a valid PDF buffer and GET /api/resume redirects to it', async () => {
    const pdfRes = await getResumeVersionPdf(
      new Request('http://localhost:3000/api/resumes/software-engineer'),
      { params: Promise.resolve({ slug: 'software-engineer' }) }
    );
    expect(pdfRes.status).toBe(200);
    expect(pdfRes.headers.get('content-type')).toBe('application/pdf');
    expect(pdfRes.headers.get('content-disposition')).toContain(
      'melese-muche-software-engineer.pdf'
    );
    const bytes = new Uint8Array(await pdfRes.arrayBuffer());
    expect(Buffer.from(bytes.subarray(0, 5)).toString('ascii')).toBe('%PDF-');

    const redirectRes = await getResumeRoute(new Request('http://localhost:3000/api/resume'));
    expect([307, 308]).toContain(redirectRes.status);
    expect(redirectRes.headers.get('location')).toBe(
      'http://localhost:3000/api/resumes/software-engineer'
    );
  });

  it('sitemap() and robots() generate clean public SEO routes', async () => {
    const entries = await sitemap();
    const urls = entries.map((e) => e.url);
    expect(urls.some((u) => u.endsWith('/projects/berry-delivery-system'))).toBe(true);
    expect(urls.some((u) => u.endsWith('/resume'))).toBe(true);
    expect(urls.some((u) => u.endsWith('/contact'))).toBe(true);

    const robotsConfig = robots();
    const rules = Array.isArray(robotsConfig.rules)
      ? robotsConfig.rules[0]
      : robotsConfig.rules;
    expect(rules?.disallow).toEqual(['/api/']);
  });
});

describe('Public Header, Footer, Home, and 404 views', () => {
  it('SiteHeader renders MELESE · Software Engineer brand, public nav links, and no Sign in buttons', () => {
    render(<SiteHeader />);

    const brandLink = screen.getByRole('link', { name: /MELESE · Software Engineer/i });
    expect(brandLink).toContainHTML('/images/logo.png');
    expect(screen.getByText('MELESE')).toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    expect(screen.queryByRole('link', { name: 'Skills' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects');
    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '/resume');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
    expect(screen.queryByRole('link', { name: /Sign in/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Switch to dark mode/i }));
    expect(setThemeMock).toHaveBeenCalledWith('dark');

    fireEvent.click(screen.getByRole('button', { name: /Open navigation menu/i }));
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeInTheDocument();
  });

  it('SiteFooter renders brand logo, quick links, social links, and hides unconfigured LinkedIn', () => {
    const { container } = render(<SiteFooter />);

    expect(container.querySelector('img[src="/images/logo.png"]')).not.toBeNull();
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects');
    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '/resume');
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/richdadpoordad'
    );
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:melesemuche70@gmail.com'
    );
    expect(screen.queryByRole('link', { name: 'LinkedIn' })).not.toBeInTheDocument();
  });

  it('HomeClient renders View Projects, Download Resume, Contact, portrait, and static Tech Stack badges without project cards', () => {
    render(
      <HomeClient
        profile={DEFAULT_PROFILE}
        skills={DEFAULT_SKILLS}
        testimonials={DEFAULT_TESTIMONIALS}
      />
    );

    expect(screen.getAllByRole('link', { name: /View Projects/i })[0]).toHaveAttribute(
      'href',
      '/projects'
    );
    expect(screen.getByRole('link', { name: /Download Resume/i })).toHaveAttribute(
      'href',
      '/resume'
    );
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
    expect(screen.queryByText('Berry Delivery System')).not.toBeInTheDocument();
    expect(
      screen.getByAltText('Melese Muche — Software Engineer')
    ).toBeInTheDocument();
    expect(screen.getByText('Next.js')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Next.js' })).not.toBeInTheDocument();
  });

  it('NotFound renders custom 404 view cleanly', () => {
    render(<NotFound />);
    expect(screen.getByText(/404 · Page Not Found/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back to Home/i })).toHaveAttribute('href', '/');
  });
});
