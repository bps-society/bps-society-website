# BPS Society — Playground Appeal

Standalone, frontend-only fundraising website for Bowdon Preparatory School Parents' Society. SumUp hosts the payment page; the website does not process payments or automatically update the fundraising total.

## Start here

- [MVP specification](docs/MVP-SPEC.md): approved scope and outstanding decisions.
- [Architecture](docs/ARCHITECTURE.md): technical design and hosted-payment boundaries.
- [Contributing](CONTRIBUTING.md): local development, checks and pull-request workflow.

## Development

Use the Node.js runtime configured in CI. Install with `pnpm install --frozen-lockfile` and start with `pnpm dev`. See `package.json` for available scripts and the CI workflow for required checks.

## Enabling donations

The Society should create and approve an **open-amount reusable SumUp Payment Link** and optionally **four reusable fixed-amount links** for £10, £25, £50 and £100. Set these public values in the Vercel environment (see `.env.example`) and redeploy. These are public URLs, **not** API credentials.

- `NEXT_PUBLIC_SUMUP_PAYMENT_LINK`: open amount ("Other amount"), entered by donor on SumUp.
- `NEXT_PUBLIC_SUMUP_PAYMENT_LINK_10`, `_25`, `_50`, `_100`: separately created, fixed-amount SumUp links. Confirm each link really charges its displayed amount.

Only approved, valid links are shown. With no configured links, the site displays a donations-unavailable message. SumUp alone confirms payment success; local navigation does not.

The playground fundraising goal is confirmed at **£10,000**. The amount raised and reconciliation date are currently unknown. Maintain these in the campaign configuration, and publish a reconciled net raised amount and update date **only after** the Society approves them. The treasurer reconciles online transactions, cash/offline receipts and refunds/chargebacks and typically announces totals at Society committee meetings every one to two months. A maintainer then publishes the approved amount; the site is not a payment ledger.

The Society's legal name, charity registration and privacy contact are in the public Society configuration. Before making the payment link live, confirm the campaign copy, privacy notice, SumUp recipient and reconciliation responsibilities. Never use payment redirects or link clicks to infer a successful donation.
