# Contributing

## Working agreement

We use lightweight spec-driven development. Before implementing user-facing behaviour, update `docs/MVP-SPEC.md` with the relevant acceptance criteria. Submit changes through a feature branch and pull request; do not push unreviewed features to `main`. Keep PRs focused and explain user impact, tests, and risks. The initial UI is for approval only.

## Stack

- Next.js App Router, React, TypeScript (strict), plain CSS.
- Vitest, React Testing Library and jest-dom for component behaviour.
- ESLint, Prettier, TypeScript checking and GitHub Actions CI.
- Vercel for production and pull-request preview deployments.
- Next.js server routes/actions for the small amount of server functionality needed; GraphQL only if a separate shared API becomes necessary.

## Architecture

The public page renders campaign information and donation controls. Future server-side checkout handlers create SumUp checkouts; a verified, idempotent webhook updates the donation ledger. Totals are derived from confirmed donations plus documented offline contributions. Never accept a browser redirect as proof of payment. Gift Aid is a separate workflow and must not be confused with checkout processing. See `docs/ARCHITECTURE.md`.

## Local development

Use Node.js 26 and install dependencies with `npm ci` using the committed lockfile, then run `npm run dev`. Before opening a PR, run `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test -- --run`, and `npm run build`. Never commit `.env.local`, keys, donor data or payment records.

## PR expectations

- Link the relevant spec requirement and describe acceptance criteria addressed.
- Include screenshots of visual changes and confirm mobile and keyboard behaviour.
- Add or update React Testing Library tests for user-facing interactions.
- For payment changes, test failed, duplicated, reordered and delayed provider events.
- Confirm CI success and inspect the Vercel preview before merge.

## Environments

Pull requests should deploy as Vercel previews; `main` deploys to production only after approval. Use separate test and live payment credentials. Do not enable production donations before the Society approves copy, totals, legal notices, payment provider and reconciliation process.
