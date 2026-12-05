# Agent instructions

This repository is the standalone Bowdon Preparatory School Parents' Society fundraising website.

## Priorities

- Follow `docs/MVP-SPEC.md` as the source of truth for approved MVP scope and acceptance criteria.
- Follow `CONTRIBUTING.md` for the working agreement and pull-request workflow; consult `package.json` and CI for the current commands and checks.
- Treat all fundraising totals and campaign details as unverified until supplied by the Society; never present sample data as real.
- The initial UI is a mockup. Do not activate the donation link until the Society approves the hosted SumUp destination, copy and reconciliation process. Do not enable Gift Aid without a separate approved process.
- Prefer the simplest maintainable design. Avoid speculative abstractions, premature GraphQL services, and unnecessary dependencies.

## Engineering rules

- TypeScript strict mode; React functional components; Next.js App Router.
- Write accessible semantic HTML, keyboard-operable controls, and responsive layouts.
- Write React Testing Library tests for user-visible behaviour, including accessible donation links. Test server-side payment state transitions only if such functionality is introduced later.
- Run the checks required by the CI workflow before proposing a merge.
- Never commit secrets, donor personal data, payment credentials, or real donation records.
- Use a Society-owned SumUp Payment Link for donations; do not build a checkout endpoint, webhook or payment ledger for the initial MVP. Do not infer payment success from navigation or browser events. Publish only Society-approved, manually reconciled totals with their last-updated date.
- Keep card entry and payment confirmation on SumUp's hosted pages. The website must not collect or log donor personal or payment information. Treat Gift Aid as a separate future workflow.
- Make changes through feature branches and pull requests. Update specs and architecture docs whenever behaviour or design decisions change.
- Keep documentation durable: describe intent, invariants and non-obvious decisions. Do not duplicate dependency/runtime versions, file inventories, test counts or other readily discoverable changing details; signpost their source of truth instead.
- Do not enable a live payment link without explicit approval.
