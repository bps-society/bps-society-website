import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DonationPanel } from '../components/donation-panel';

describe('DonationPanel', () => {
  it('starts at £25 with checkout disabled in preview', () => {
    render(<DonationPanel />);
    expect(screen.getByRole('button', { name: '£25' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: /coming soon/i })).toBeDisabled();
  });

  it('switches between preset amounts and a custom amount', () => {
    render(<DonationPanel />);
    fireEvent.change(screen.getByLabelText(/own amount/i), {
      target: { value: '42' },
    });
    expect(screen.getByRole('button', { name: /£42.00/ })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: '£50' }));
    expect(screen.getByRole('button', { name: '£50' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByLabelText(/own amount/i)).toHaveValue(null);
    fireEvent.change(screen.getByLabelText(/own amount/i), {
      target: { value: '12.50' },
    });
    expect(screen.getByRole('button', { name: /£12.50/ })).toBeDisabled();
  });

  it('does not display a donation amount for invalid custom values', () => {
    render(<DonationPanel />);
    for (const value of ['0', '-1', '']) {
      fireEvent.change(screen.getByLabelText(/own amount/i), {
        target: { value },
      });
      expect(
        screen.getByRole('button', { name: /coming soon/i }),
      ).not.toHaveTextContent(/Donate £/);
    }
  });
});
