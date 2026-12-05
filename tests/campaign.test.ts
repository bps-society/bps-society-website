import { describe, expect, it } from 'vitest';
import {
  campaign,
  formattedDate,
  percentRaised,
  pounds,
  sumUpPaymentLink,
} from '../lib/campaign';

describe('campaign configuration', () => {
  it('only accepts complete, valid approved fundraising figures', () => {
    expect(campaign.goalPence).toBe(1_000_000);
    if (campaign.figures !== null) {
      expect(campaign.figures.raisedPence).toBeGreaterThanOrEqual(0);
      expect(campaign.figures.updatedOn).toMatch(
        /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/,
      );
    }
  });

  it('calculates percentage and clamps invalid progress', () => {
    expect(percentRaised(50, 200)).toBe(25);
    expect(percentRaised(250, 200)).toBe(100);
    expect(percentRaised(-1, 200)).toBe(0);
    expect(percentRaised(10, 0)).toBe(0);
    expect(percentRaised(Number.NaN, 100)).toBe(0);
    expect(percentRaised(50, Number.POSITIVE_INFINITY)).toBe(0);
  });

  it('formats approved GBP amounts and dates', () => {
    expect(pounds(1500000)).toBe('£15,000');
    expect(pounds(12345)).toBe('£123.45');
    expect(formattedDate('2026-12-05')).toBe('5 December 2026');
  });

  it('accepts only secure SumUp hosted payment destinations', () => {
    expect(sumUpPaymentLink('https://pay.sumup.com/b2c/EXAMPLE')).toBe(
      'https://pay.sumup.com/b2c/EXAMPLE',
    );
    for (const value of [
      undefined,
      '',
      'https://example.com',
      'http://pay.sumup.com/b2c/EXAMPLE',
      'https://pay.sumup.com.evil.example/x',
      'javascript:alert(1)',
      'https://pay.sumup.com/',
      'https://user@pay.sumup.com/b2c/EXAMPLE',
    ]) {
      expect(sumUpPaymentLink(value)).toBeNull();
    }
  });
});
