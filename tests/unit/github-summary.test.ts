import { describe, expect, it } from 'vitest';
import { summarizeRepos } from '@/lib/github';

describe('summarizeRepos', () => {
  it('excludes forks and computes language percentages and total stars', () => {
    const result = summarizeRepos(
      'richdadpoordad',
      [
        {
          id: 1,
          name: 'delivery-system',
          description: 'Delivery platform',
          html_url: 'https://github.com/richdadpoordad/delivery-system',
          language: 'TypeScript',
          stargazers_count: 5,
          forks_count: 1,
          updated_at: '2026-01-01T00:00:00Z',
          fork: false,
        },
        {
          id: 2,
          name: 'forked-repo',
          description: 'Fork',
          html_url: 'https://github.com/richdadpoordad/forked-repo',
          language: 'Python',
          stargazers_count: 99,
          forks_count: 0,
          updated_at: '2026-01-01T00:00:00Z',
          fork: true,
        },
        {
          id: 3,
          name: 'agri-market',
          description: 'Agri platform',
          html_url: 'https://github.com/richdadpoordad/agri-market',
          language: 'TypeScript',
          stargazers_count: 3,
          forks_count: 0,
          updated_at: '2026-01-02T00:00:00Z',
          fork: false,
        },
      ],
      'live'
    );

    expect(result.repos).toHaveLength(2);
    expect(result.totalStars).toBe(8);
    expect(result.languages[0]).toEqual({ name: 'TypeScript', count: 2, percentage: 100 });
    expect(result.source).toBe('live');
  });
});
