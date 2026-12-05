import React from 'react';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import Home from '../app/page';

it('names the home link using its visible text', () => {
  render(<Home />);
  expect(
    screen.getByRole('link', { name: 'Bowdon Prep Parents’ Society' }),
  ).toHaveAttribute('href', '/');
});
