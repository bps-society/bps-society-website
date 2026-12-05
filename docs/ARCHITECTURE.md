# Architecture

## Initial fundraising MVP

A public Next.js App Router website hosted on Vercel. The initial MVP is frontend-only: the site displays Society-approved campaign details and links to a hosted SumUp Payment Link. SumUp handles the payment form and processing, so the website needs no checkout API, webhooks, payment credentials, database or donor accounts.

Use reusable **fixed-amount SumUp Payment Links** for suggested donations (£10, £25, £50 and £100) and a separate reusable **open-amount link** for "Other amount". Each suggested amount navigates to its corresponding fixed-amount hosted checkout; the open-amount link lets donors enter the amount on SumUp. Configure each destination independently. A static open-amount link does not have a documented, supported URL parameter for dynamically prefilling an amount; never imply that local form state controls payment when it does not. Until the relevant links are configured and approved, show an unavailable state rather than an active donation control.

## Fundraising totals

The Society treasurer ordinarily reconciles payments in SumUp's dashboard, accounts for refunds or chargebacks, and combines the verified net amount with recorded offline fundraising. The treasurer reports figures at committee meetings, normally every one to two months. After those reports, a designated maintainer updates the approved campaign snapshot in source-controlled configuration and deploys it. Updates can happen sooner if the Society confirms new figures.

- The published total is a **manually maintained snapshot**, not a real-time SumUp balance.
- Display an "updated" date with the approved figures, and distinguish donations received from the campaign goal.
- Never infer or **claim** payment success from following a link, returning to the website, or an unverified browser event. Ephemeral local-only presentation state is fine when it is clearly non-authoritative; for example, a return message may ask donors to check their SumUp receipt, but must not claim payment succeeded.
- Keep illustrative figures explicitly labelled until replaced with approved, reconciled values.

This approach avoids maintaining a second payment ledger. SumUp and the Society's accounting records remain authoritative; the website is only a published summary.

## Boundaries

- Website: campaign presentation, current approved figures and navigation to SumUp. It holds no payment credentials or donor records.
- SumUp: hosted payment page, payment processing and transaction history.
- Society: reconciliation of online and offline receipts, refunds and chargebacks, approval of amounts and updates to the published figures.
- Gift Aid: separate decision and workflow; not implied by a SumUp payment or offered by the initial MVP.

## Possible future evolution

If manual reconciliation becomes too burdensome, introduce the smallest server-side integration necessary to verify SumUp transactions and publish trustworthy totals. At that point, design authentication, idempotency, refunds/chargebacks, data retention and reconciliation before making totals automatic. This is **not** a requirement for the first milestone.

The pre-loved uniform shop and other Society features are later milestones and may have different needs for payments, inventory and collection.

## Decisions

- Start with one playground campaign and a static site; do not build an API or database speculatively.
- Prefer four SumUp-hosted reusable fixed-amount links (£10/£25/£50/£100) plus a reusable open-amount link; fixed suggestions remain optional if only the open-amount link is available.
- Keep the current fundraising UI as a design preview until approved links are supplied and the already-approved £10,000 target is shown; publish the raised amount only when verified.
