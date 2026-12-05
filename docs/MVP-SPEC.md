# MVP specification — Playground fundraising

Status: **Draft for Society approval**. This is a specification, not authorization to collect payments.

## Goal

A standalone, public, mobile-first website that transparently shows progress toward Bowdon Preparatory School Parents' Society's playground renovation goal and enables secure one-off donations with minimal ongoing maintenance.

## User journeys

1. A visitor understands the playground project, fundraising target, manually published total, remaining amount, and when the total was last updated.
2. A visitor selects a suggested £10, £25, £50 or £100 donation, which opens the corresponding fixed-amount SumUp checkout, or chooses "Other amount" and enters an amount on SumUp's hosted page.
3. The visitor receives payment feedback from SumUp. The Society website makes no independent claim that a payment succeeded.
4. The Society treasurer reconciles SumUp transactions (including refunds/chargebacks) and offline receipts and normally reports totals at committee meetings every one to two months. A designated maintainer updates the published total through source control and deployment after the figures have been confirmed.

## MVP scope

- Single playground campaign; no account or login required for donors.
- Responsive, accessible landing page with campaign description, progress, charity identification and a clear external donation action.
- Reusable SumUp Payment Links managed by the Society: optional fixed-amount links for suggested £10/£25/£50/£100 gifts and an open-amount link for a donor-chosen amount. Only configured, approved destinations are actionable; SumUp handles card details, checkout and confirmation.
- The Society-approved fundraising target is **£10,000**. The amount raised and its last-updated date remain unpublished until the Society provides reconciled figures. The amount raised is maintained manually. No automatic calculation from payment redirects.
- Static/frontend-only deployment: no custom checkout API, payment webhook, donation database, payment credentials or donor-data handling in the website.
- Privacy and legal information appropriate to a site linking to a separate hosted payment provider.
- Automated lint, formatting, type checking, tests, build and pull-request CI.

Each suggested amount must link to its own fixed-amount checkout; do not simulate passing local input into a single open-amount link. Show a neutral unavailable state for missing links. Local-only display state is allowed, but never present payment as completed without provider verification. SumUp remains responsible for payment confirmation.

## Milestone boundary

This is the first fundraising milestone of the wider Society website, not the complete Society product. The pre-loved uniform shop, announcements and other Society functions remain future milestones.

## Deferred

- Automatic donation totals, server-created checkouts, payment APIs/webhooks, independent payment ledger, committee admin, accounts and recurring payments.
- Uniform shop, multi-campaign support, donor wall, rewards/plaques, automated Swiftaid claims and GraphQL API.
- Gift Aid: confirm a compliant declaration and claims process before enabling; do not advertise a Gift Aid uplift as confirmed until verified.

## Acceptance criteria

- [ ] Page works on 320px mobile through desktop and supports keyboard and screen-reader use.
- [ ] All mock values are visibly identified as illustrative until real campaign figures are approved.
- [ ] Suggested amount actions use separately approved HTTPS SumUp fixed-amount Payment Links, with an "Other amount" action using the approved reusable open-amount link. Missing links cannot be selected.
- [ ] A suggested amount is fixed in its corresponding SumUp checkout; "Other amount" is entered on SumUp's hosted page. The website does not collect or transmit card data.
- [ ] The site does not present an unverified payment result as success.
- [ ] The approved £10,000 campaign goal is displayed even while the amount raised is unknown. Raised total, progress percentage and last-updated date appear only after the Society confirms reconciled figures.
- [ ] The Society treasurer's reconciliation process accounts for offline receipts, fees where relevant, and refunds/chargebacks; approved totals are normally published following committee meetings every one to two months, not derived from link clicks.
- [ ] No private payment credentials or donor records are deployed with the site.
- [ ] Tests cover configured and missing suggested/open-amount links, safe destinations, accessible donation actions and approved/unavailable campaign progress.
- [ ] CI passes before merge. Contributors can submit PRs without a Vercel account. A Vercel preview is optional for review and is not a merge requirement. Production deployment from `main` follows approval.

## Open decisions

- Approved opening total, last-updated date and campaign copy/images.
- Society-owned reusable SumUp Payment Links: fixed £10/£25/£50/£100 links (if offered) and an open-amount link.
- Designated maintainer for publishing treasurer-confirmed figures, and the accounting records used as the source of truth (treasurer normally reports at committee meetings every one to two months).
- Privacy/legal notices, Gift Aid and Swiftaid eligibility.
