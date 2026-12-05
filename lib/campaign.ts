export const campaign = {
  title: 'A playground for every adventure',
  goalPence: 1500000,
  raisedPence: 845000,
};
export function percentRaised(raised: number, goal: number) {
  return goal > 0 ? Math.min(100, Math.max(0, (raised / goal) * 100)) : 0;
}
export function pounds(pence: number) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  }).format(pence / 100);
}
