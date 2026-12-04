import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AnimatedHeroHeading } from '@/components/home/AnimatedHeroHeading';

describe('AnimatedHeroHeading', () => {
  it('exposes continuous accessible text for screen readers', () => {
    render(<AnimatedHeroHeading />);

    expect(
      screen.getByText('Melese Muche, Software Engineer and Fullstack Developer')
    ).toBeInTheDocument();
  });

  it('renders initial rotating phrase visibly', () => {
    render(<AnimatedHeroHeading />);

    expect(screen.getByText('Software Engineer')).toBeInTheDocument();
  });
});
