import { sumUpPaymentLink } from '../lib/campaign';

export type DonationLinks = {
  open?: string;
  ten?: string;
  twentyFive?: string;
  fifty?: string;
  hundred?: string;
};

export function DonationPanel({
  paymentLinks = {},
}: {
  paymentLinks?: DonationLinks;
}) {
  const suggested = [
    { label: '£10', url: sumUpPaymentLink(paymentLinks.ten) },
    { label: '£25', url: sumUpPaymentLink(paymentLinks.twentyFive) },
    { label: '£50', url: sumUpPaymentLink(paymentLinks.fifty) },
    { label: '£100', url: sumUpPaymentLink(paymentLinks.hundred) },
  ].filter(
    (option): option is { label: string; url: string } => option.url !== null,
  );
  const other = sumUpPaymentLink(paymentLinks.open);
  const available = suggested.length > 0 || other !== null;

  return (
    <section className="donation-panel" aria-labelledby="donate-title">
      <span className="eyebrow">Support our pupils</span>
      <h2 id="donate-title">Contribute to the appeal.</h2>
      <p>
        Giving is at the heart of our school community. Every gift directly
        supports our new playground for Bowdon Preparatory School.
      </p>
      {available ? (
        <>
          {suggested.length > 0 && (
            <>
              <p className="donation-prompt">Choose a suggested donation:</p>
              <div
                className="donation-amounts"
                aria-label="Suggested donations"
              >
                {suggested.map(({ label, url }) => (
                  <a
                    className="donation-amount"
                    href={url}
                    key={label}
                    rel="noopener noreferrer"
                    aria-label={`Donate ${label} securely with SumUp`}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </>
          )}
          {other && (
            <a className="donate-button" href={other} rel="noopener noreferrer">
              {suggested.length > 0
                ? 'Other amount ↗'
                : 'Donate securely with SumUp ↗'}
            </a>
          )}
          <p className="disclaimer">
            Donations are processed securely via SumUp. Suggested amounts are
            fixed at checkout; select Other amount to enter a contribution of
            your choice on SumUp. Card details are never collected on this site.
          </p>
        </>
      ) : (
        <p className="donation-unavailable" role="status">
          Online donations are not open just yet. Please check back shortly to
          support the appeal.
        </p>
      )}
    </section>
  );
}
