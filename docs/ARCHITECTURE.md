# Architecture

## MVP
A public Next.js App Router application deployed to Vercel. React renders the playground campaign page. A future server-only checkout endpoint calls SumUp. A server-only webhook handler verifies payment state and records confirmed payments idempotently. The progress total is verified online donations plus documented offline fundraising.

## Data model (planned)
`Campaign(id, title, targetPence, offlineRaisedPence, updatedAt)`; `Donation(id, campaignId, provider, providerCheckoutId, amountPence, currency, status, confirmedAt)`; unique provider payment identifiers prevent double counting.

## Boundaries
- Browser: display, amount selection and navigation; never payment credentials.
- Server: checkout creation, validation, webhook verification and reconciliation.
- Database: authoritative donation ledger. Database provider to be selected before payments go live.
- Gift Aid: independent workflow; not implemented in the design mockup.

## Decisions
- Single playground campaign for MVP.
- No standalone GraphQL server unless a shared API is justified.
- Hosted SumUp checkout preferred initially to minimise PCI scope.
- Mock data must remain clearly labelled until approved.
