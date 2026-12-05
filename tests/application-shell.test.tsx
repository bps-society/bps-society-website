import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from '../app/page';

describe('application shell', () => {
  it('names the home link using its visible text', () => {
    render(<Home />);
    expect(
      screen.getByRole('link', { name: 'Bowdon Prep Parents’ Society' }),
    ).toHaveAttribute('href', '/');
  });

  it('identifies the society and clearly labels the design preview', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Big adventures begin here.',
    );
    expect(
      screen.getByText('The playground appeal · Design preview'),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Charity details to be verified/i),
    ).toBeInTheDocument();
  });
});
