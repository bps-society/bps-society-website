import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DonationPanel } from '../components/donation-panel';

describe('DonationPanel', () => {
  it('does not offer a payment action without an approved link', () => {
    render(<DonationPanel />);
    expect(screen.getByRole('status')).toHaveTextContent(/not yet enabled/i);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('offers an open-amount SumUp link without pretending to submit a local amount', () => {
    render(
      <DonationPanel
        paymentLinks={{ open: 'https://pay.sumup.com/b2c/OPEN' }}
      />,
    );
    const link = screen.getByRole('link', {
      name: /donate securely with sumup/i,
    });
    expect(link).toHaveAttribute('href', 'https://pay.sumup.com/b2c/OPEN');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(
      screen.queryByRole('link', { name: /donate £/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('offers only configured suggested amounts and links each to its own fixed checkout', () => {
    render(
      <DonationPanel
        paymentLinks={{
          ten: 'https://pay.sumup.com/b2c/FIXED10',
          fifty: 'https://pay.sumup.com/b2c/FIXED50',
          open: 'https://pay.sumup.com/b2c/OPEN',
        }}
      />,
    );
    expect(
      screen.getByRole('link', { name: /donate £10 securely/i }),
    ).toHaveAttribute('href', 'https://pay.sumup.com/b2c/FIXED10');
    expect(
      screen.getByRole('link', { name: /donate £50 securely/i }),
    ).toHaveAttribute('href', 'https://pay.sumup.com/b2c/FIXED50');
    expect(screen.getByRole('link', { name: /other amount/i })).toHaveAttribute(
      'href',
      'https://pay.sumup.com/b2c/OPEN',
    );
    expect(
      screen.queryByRole('link', { name: /donate £25 securely/i }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  it('allows a fixed-amount link without the optional open-amount link', () => {
    render(
      <DonationPanel
        paymentLinks={{ hundred: 'https://pay.sumup.com/b2c/FIXED100' }}
      />,
    );
    expect(
      screen.getByRole('link', { name: /donate £100 securely/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /other amount/i }),
    ).not.toBeInTheDocument();
  });

  it('rejects unsafe destinations instead of exposing clickable donation links', () => {
    render(
      <DonationPanel
        paymentLinks={{
          ten: 'https://pay.sumup.com.evil.example/collect',
          open: 'http://pay.sumup.com/b2c/OPEN',
        }}
      />,
    );
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });
});
