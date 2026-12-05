# Contributing

## Working agreement

We use lightweight spec-driven development. Before implementing user-facing behaviour, record the acceptance criteria in the relevant spec. Use `docs/MVP-SPEC.md` for the MVP. For later work, update an existing feature spec or add one under `docs/`. Open a pull request from a feature branch. Branch protection requires changes to `main` to go through a pull request. Keep PRs focused and explain user impact, tests, and risks. The initial UI is for approval only.

## Stack and source of truth

The application uses Next.js, React and TypeScript, with automated quality checks and preview deployments. Refer to `package.json` for current dependencies and commands, the lockfile for resolved dependency versions, and the CI workflow for the Node.js runtime and enforced checks. Those files are authoritative; avoid repeating their changing details here.

## Architecture

The initial website is frontend-only: it publishes Society-approved campaign information and links donors to a reusable SumUp-hosted Payment Link, where they choose their amount. The Society reconciles online and offline receipts and maintains the published total manually. Do not infer completed payments from a browser redirect or link click. Gift Aid is a separate workflow. See `docs/ARCHITECTURE.md`.

## Local development

Use the Node.js runtime configured in CI. Install dependencies with `pnpm install --frozen-lockfile` using the committed lockfile, then start the development server with `pnpm dev`. Before opening a PR, run the checks defined in the CI workflow. Consult `package.json` for other available scripts. Never commit `.env.local`, keys, donor data or payment records.

## PR expectations

- Link the relevant spec requirement and describe acceptance criteria addressed.
- Include screenshots of visual changes and confirm mobile and keyboard behaviour.
- Add or update React Testing Library tests for user-facing interactions.
- For donation-link changes, verify the approved destination, accessible link behaviour and absence of misleading success claims. If server-side payment processing is introduced later, add tests for verification and repeated, delayed or reordered events.
- Confirm CI passes before merging. Reviewers may use a Vercel preview when one is available.

## Environments

Contributors can submit pull requests without a Vercel account. Production deployment from `main` requires approval. The initial site needs no payment API credentials. Do not enable production donations before the Society approves copy, totals, legal notices, the hosted SumUp Payment Link and the manual reconciliation process.
