import '@testing-library/jest-dom/vitest';
import React from 'react';
import { vi } from 'vitest';

globalThis.React = React;

vi.mock('next/image', () => ({
  default: (
    props: React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean; priority?: boolean }
  ) => {
    const imgProps = { ...props };
    delete imgProps.fill;
    delete imgProps.priority;
    return React.createElement('img', { ...imgProps, alt: imgProps.alt ?? '' });
  },
}));
