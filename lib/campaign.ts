export interface CampaignFigures {
  raisedPence: number;
  updatedOn: string; // ISO date (YYYY-MM-DD) of the last reconciliation
}

export const campaign: {
  title: string;
  goalPence: number;
  figures: CampaignFigures | null;
} = {
  title: 'Playground appeal',
  goalPence: 1_000_000,
  // Populate only after the Society approves its reconciled figures.
  figures: {
    raisedPence: 258_711,
    updatedOn: '2026-12-07',
  },
};

export function percentRaised(raised: number, goal: number): number {
  if (!Number.isFinite(raised) || !Number.isFinite(goal) || goal <= 0) {
    return 0;
  }
  return Math.min(100, Math.max(0, (raised / goal) * 100));
}

export function pounds(pence: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: pence % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(pence / 100);
}

export function formattedDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T12:00:00Z`));
}

/** Only an HTTPS SumUp-hosted payment page is accepted as a donation destination. */
export function sumUpPaymentLink(value?: string | null): string | null {
  if (!value?.trim()) return null;

  try {
    const url = new URL(value.trim());
    if (
      url.protocol !== 'https:' ||
      !['pay.sumup.com', 'pay.sumup.io'].includes(url.hostname) ||
      url.username ||
      url.password ||
      url.pathname === '/'
    ) {
      return null;
    }
    return url.toString();
  } catch {
    return null;
  }
}
