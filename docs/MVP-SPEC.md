# MVP specification — Playground fundraising

Status: **Draft for Society approval**. This is a specification, not authorization to collect payments.

## Goal

A standalone, public, mobile-first website that transparently shows progress toward Bowdon Preparatory School Parents' Society's playground renovation goal and enables secure one-off donations.

## User journeys

1. A visitor understands the playground project, target, amount raised, and remaining amount.
2. A visitor chooses a suggested donation (£10, £25, £50, £100) or enters a custom amount in GBP.
3. A visitor proceeds to a hosted SumUp checkout, pays, and returns to an understandable success or failure page.
4. The Society can reconcile successful online payments with manually recorded offline fundraising totals.

## MVP scope

- Single playground campaign; no login required.
- Responsive, accessible landing page with progress, description, donation amount selection, and charity identification.
- Configurable campaign target and opening offline contribution amount, both clearly sourced and timestamped.
- Secure server-created SumUp checkout; never expose API credentials or trust client-submitted payment status.
- Provider webhook processing with signature/authenticity checks where supported, replay protection, idempotent persistence, and server-side verification of final payment status.
- Success/pending/failure messaging; no false claim of completed donation on redirect alone.
- Privacy notice and minimal personal-data retention.
- Automated lint, formatting, typecheck, tests, build and pull-request CI.

## Milestone boundary

This is the first fundraising milestone of the wider Society website, not the complete Society product. The pre-loved uniform shop, announcements and other Society functions remain future milestones.

## Deferred

- Uniform shop, multi-campaign support, accounts, donor wall, rewards/plaques, recurring payments, committee admin, automated Swiftaid claims, and GraphQL API.
- Gift Aid: confirm a compliant declaration and claims process before enabling; do not advertise a Gift Aid uplift as confirmed until verified.

## Acceptance criteria

- [ ] Page works on 320px mobile through desktop and supports keyboard and screen reader use.
- [ ] All mock values are visibly identified as illustrative until real campaign figures are approved.
- [ ] Amount picker validates positive GBP amounts and displays clear errors.
- [ ] Donation checkout is created on the server and payment amount is validated server-side.
- [ ] Only verified, settled/confirmed transactions count toward totals, exactly once.
- [ ] Refreshing or replaying callbacks does not duplicate donations, refunds or chargeback adjustments.
- [ ] Progress includes an explicitly recorded offline starting amount and verified online donations.
- [ ] Errors do not expose secrets or donor personal information.
- [ ] Unit and integration tests cover amount selection, checkout, webhook failure/replay, refunds and chargebacks.
- [ ] CI passes before merge; Vercel previews run for pull requests, production deployment from main.

## Open decisions

- Approved fundraising target, opening total and campaign copy/images.
- SumUp account API access and commercial terms.
- Persistence provider and reconciliation procedure.
- Gift Aid capture, Swiftaid eligibility and privacy/retention policy.
