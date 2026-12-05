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
      <span className="eyebrow">Make a difference</span>
      <h2 id="donate-title">Be part of the story.</h2>
      <p>
        Every contribution helps us create a better playground for Bowdon Prep.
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
            Payments are made securely on SumUp. Suggested amounts are fixed at
            checkout; choose Other amount to enter your own donation on SumUp.
            We never collect card details here.
          </p>
        </>
      ) : (
        <p className="donation-unavailable" role="status">
          Online donations are not yet enabled. Please check back soon.
        </p>
      )}
    </section>
  );
}
