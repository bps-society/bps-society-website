import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from '../app/page';
import { campaign } from '../lib/campaign';
import { society } from '../lib/society';

describe('fundraising homepage', () => {
  it('shows branding without inventing fundraising figures or payment results', () => {
    render(<Home />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Big adventures begin here.',
    );
    expect(screen.getByText('£10,000')).toBeInTheDocument();
    if (campaign.figures === null) {
      expect(
        screen.getByText(/amount raised will be published/i),
      ).toBeInTheDocument();
      expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    } else {
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
    }
    expect(screen.queryByText(/payment successful/i)).not.toBeInTheDocument();
    expect(
      screen.getByText(new RegExp(society.charityNumber)),
    ).toBeInTheDocument();
  });
});
