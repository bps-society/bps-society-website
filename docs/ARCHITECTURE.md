# Architecture

## MVP

A public Next.js App Router application deployed to Vercel. React renders the playground campaign page. A future server-only checkout endpoint calls SumUp. A server-only webhook handler verifies payment state and records verified payments and subsequent refunds or chargebacks idempotently. The progress total is verified online donations plus documented offline fundraising.

## Data model (planned)

`Campaign(id, title, targetPence, offlineRaisedPence, updatedAt)`; `Donation(id, campaignId, provider, providerCheckoutId, amountPence, currency, status, confirmedAt)`; unique provider payment identifiers prevent double counting. Record payment lifecycle events (including full/partial refunds, disputes and chargebacks) with unique provider event IDs and an auditable reconciliation history. Calculate net raised from confirmed payments less confirmed refunds/chargebacks, never from checkout redirects.

## Boundaries

- Browser: display, amount selection and navigation; never payment credentials.
- Server: checkout creation, validation, webhook verification and reconciliation.
- Database: authoritative donation ledger. Database provider to be selected before payments go live.
- Gift Aid: independent workflow; not implemented in the design mockup.

## Decisions

- Single playground campaign for the first fundraising milestone, not a restriction on the longer-term Society website (including the planned pre-loved uniform shop).
- No standalone GraphQL server unless a shared API is justified.
- Hosted SumUp checkout preferred initially to minimise PCI scope.
- Mock data must remain clearly labelled until approved.
