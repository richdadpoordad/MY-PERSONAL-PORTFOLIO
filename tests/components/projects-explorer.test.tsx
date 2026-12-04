import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ProjectsExplorer } from '@/components/projects/ProjectsExplorer';
import { DEFAULT_PROJECTS } from '@/lib/data/default-portfolio';

describe('ProjectsExplorer', () => {
  it('renders all default projects and filters by search query', async () => {
    render(<ProjectsExplorer projects={DEFAULT_PROJECTS} />);

    expect(screen.getByText('Agricultural Marketplace')).toBeInTheDocument();
    expect(screen.getByText('Berry Delivery System')).toBeInTheDocument();
    expect(screen.getByText('Social Media Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Pharmacy Management System')).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search projects/i);
    fireEvent.change(searchInput, { target: { value: 'Berry' } });

    expect(screen.getByText('Berry Delivery System')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('Agricultural Marketplace')).not.toBeInTheDocument();
    });
  });

  it('filters by technology chip', async () => {
    render(<ProjectsExplorer projects={DEFAULT_PROJECTS} />);

    const prismaChip = screen.getByRole('button', { name: 'Prisma ORM' });
    fireEvent.click(prismaChip);

    expect(screen.getByText('Pharmacy Management System')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('Social Media Dashboard')).not.toBeInTheDocument();
    });
  });
});
