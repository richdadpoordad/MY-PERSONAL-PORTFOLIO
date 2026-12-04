import { Prisma } from '@prisma/client';
import { isDatabaseConfigured, prisma } from '@/lib/db';

export interface GithubRepoDTO {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
}

export interface GithubSummaryDTO {
  username: string;
  repos: GithubRepoDTO[];
  totalStars: number;
  languages: Array<{ name: string; count: number; percentage: number }>;
  source: 'live' | 'cache' | 'fallback';
}

const FALLBACK_GITHUB: GithubSummaryDTO = {
  username: process.env.GITHUB_USERNAME || 'richdadpoordad',
  repos: [
    {
      id: 1,
      name: 'delivery-system',
      description:
        'Berry Delivery System — multi-role ordering and delivery platform with phone OTP login.',
      htmlUrl: 'https://github.com/richdadpoordad/delivery-system',
      language: 'TypeScript',
      stargazersCount: 0,
      forksCount: 0,
      updatedAt: new Date().toISOString(),
    },
    {
      id: 2,
      name: 'MY-PERSONAL-PORTFOLIO',
      description: 'Modern fullstack Next.js, TypeScript, Tailwind CSS & Neon Prisma portfolio.',
      htmlUrl: 'https://github.com/richdadpoordad/MY-PERSONAL-PORTFOLIO',
      language: 'TypeScript',
      stargazersCount: 0,
      forksCount: 0,
      updatedAt: new Date().toISOString(),
    },
  ],
  totalStars: 0,
  languages: [
    { name: 'TypeScript', count: 2, percentage: 100 },
  ],
  source: 'fallback',
};

interface RawGithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export function summarizeRepos(
  username: string,
  rawRepos: RawGithubRepo[],
  source: GithubSummaryDTO['source']
): GithubSummaryDTO {
  const nonForks = rawRepos.filter((r) => !r.fork).slice(0, 6);
  const repos: GithubRepoDTO[] = nonForks.map((r) => ({
    id: r.id,
    name: r.name,
    description: r.description,
    htmlUrl: r.html_url,
    language: r.language,
    stargazersCount: r.stargazers_count,
    forksCount: r.forks_count,
    updatedAt: r.updated_at,
  }));

  const totalStars = repos.reduce((sum, r) => sum + r.stargazersCount, 0);
  const langCounts = new Map<string, number>();
  for (const repo of repos) {
    if (repo.language) {
      langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
    }
  }

  const totalWithLang = Array.from(langCounts.values()).reduce((a, b) => a + b, 0) || 1;
  const languages = Array.from(langCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / totalWithLang) * 100),
    }));

  return { username, repos, totalStars, languages, source };
}

export async function getGithubSummary(): Promise<GithubSummaryDTO> {
  const username = process.env.GITHUB_USERNAME?.trim() || 'richdadpoordad';
  const cacheKey = `github:repos:${username}`;
  let staleCache: GithubSummaryDTO | null = null;

  // 1. Check Neon PostgreSQL cache first
  if (isDatabaseConfigured) {
    try {
      const cached = await prisma.githubCache.findUnique({ where: { key: cacheKey } });
      if (cached) {
        const parsed = cached.payload as unknown as GithubSummaryDTO;
        if (cached.expiresAt.getTime() > Date.now()) {
          return { ...parsed, source: 'cache' };
        }
        staleCache = { ...parsed, source: 'cache' };
      }
    } catch {
      // Ignore DB cache read errors and continue
    }
  }

  // 2. Fetch fresh data from GitHub API
  try {
    const headers: HeadersInit = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'melese-muche-portfolio',
    };
    if (process.env.GITHUB_TOKEN?.trim()) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=10`,
      { headers, next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      return staleCache ?? FALLBACK_GITHUB;
    }

    const raw = (await res.json()) as RawGithubRepo[];
    if (!Array.isArray(raw) || raw.length === 0) {
      return staleCache ?? FALLBACK_GITHUB;
    }

    const summary = summarizeRepos(username, raw, 'live');

    // 3. Persist cache to Neon PostgreSQL (1 hour TTL)
    if (isDatabaseConfigured) {
      try {
        const jsonPayload = summary as unknown as Prisma.InputJsonValue;
        await prisma.githubCache.upsert({
          where: { key: cacheKey },
          update: {
            payload: jsonPayload,
            expiresAt: new Date(Date.now() + 60 * 60 * 1000),
          },
          create: {
            key: cacheKey,
            payload: jsonPayload,
            expiresAt: new Date(Date.now() + 60 * 60 * 1000),
          },
        });
      } catch {
        // Non-fatal if cache write fails
      }
    }

    return summary;
  } catch {
    return staleCache ?? FALLBACK_GITHUB;
  }
}
