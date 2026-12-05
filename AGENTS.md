# Agent instructions

This repository is the standalone Bowdon Preparatory School Parents' Society fundraising website.

## Priorities

- Follow `docs/MVP-SPEC.md` as the source of truth for approved MVP scope and acceptance criteria.
- Follow `CONTRIBUTING.md` for architecture, quality gates, and pull-request workflow.
- Treat all fundraising totals and campaign details as unverified until supplied by the Society; never present sample data as real.
- The initial UI is a mockup. Do not activate payment collection or Gift Aid declarations without explicit approval and tested provider credentials.
- Prefer the simplest maintainable design. Avoid speculative abstractions, premature GraphQL services, and unnecessary dependencies.

## Engineering rules

- TypeScript strict mode; React functional components; Next.js App Router.
- Write accessible semantic HTML, keyboard-operable controls, and responsive layouts.
- Write React Testing Library tests for user-visible behaviour, and integration tests for future payment state transitions.
- Run lint, typecheck, tests and production build before proposing a merge.
- Never commit secrets, donor personal data, payment credentials, or real donation records.
- Never trust amounts or payment status sent by a browser; verify provider callbacks server-side, ensure idempotency, and calculate progress only from confirmed donations.
- Keep payment and Gift Aid integrations server-side; avoid logging personal information.
- Make changes through feature branches and pull requests. Update specs and architecture docs whenever behaviour or design decisions change.
- Do not merge or deploy live payment processing without explicit approval.
