import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ProjectsExplorer } from '@/components/projects/ProjectsExplorer';
import { DEFAULT_PROJECTS } from '@/lib/data/default-portfolio';

describe('ProjectsExplorer', () => {
  it('renders projects and filters by search query', async () => {
    render(<ProjectsExplorer projects={DEFAULT_PROJECTS} />);

    expect(screen.getByText('Agricultural Marketplace')).toBeInTheDocument();
    expect(screen.getByText('Berry Delivery System')).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search projects/i);
    fireEvent.change(searchInput, { target: { value: 'Berry' } });

    expect(screen.getByText('Berry Delivery System')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('Agricultural Marketplace')).not.toBeInTheDocument();
    });
  });

  it('filters by technology chip', async () => {
    render(<ProjectsExplorer projects={DEFAULT_PROJECTS} />);

    const vitestChip = screen.getByRole('button', { name: 'Vitest' });
    fireEvent.click(vitestChip);

    expect(screen.getByText('Berry Delivery System')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText('Agricultural Marketplace')).not.toBeInTheDocument();
    });
  });
});
