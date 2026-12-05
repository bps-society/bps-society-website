import { describe, expect, it } from 'vitest';
import { percentRaised, pounds } from '../lib/campaign';

describe('campaign formatting', () => {
  it('calculates percentage and clamps invalid progress', () => {
    expect(percentRaised(50, 200)).toBe(25);
    expect(percentRaised(250, 200)).toBe(100);
    expect(percentRaised(-1, 200)).toBe(0);
    expect(percentRaised(10, 0)).toBe(0);
  });

  it('formats amounts as GBP', () => {
    expect(pounds(1500000)).toBe('£15,000');
  });
});
