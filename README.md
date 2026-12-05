# BPS Society — Playground Appeal

Standalone fundraising website for Bowdon Preparatory School Parents' Society. This repository currently contains an **illustrative UI mockup**, not a live donation service.

## Start here

- [MVP specification](docs/MVP-SPEC.md): scope, acceptance criteria and decisions still needed.
- [Architecture](docs/ARCHITECTURE.md): technical design and payment boundaries.
- [Contributing](CONTRIBUTING.md): local setup, testing and pull-request workflow.
- [Agent instructions](AGENTS.md): engineering rules for coding agents.

## Development

Requires Node.js 26. Install dependencies with `npm ci`, then `npm run dev`. Run `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test -- --run`, and `npm run build` before review. CI checks pull requests; Vercel is intended to deploy preview builds from pull requests once linked to this repository.

## Status

The playground fundraising amounts, copy and visuals are placeholders pending Society approval. SumUp checkout, persistent totals and Gift Aid are not connected. Do not accept donations until payment security, reconciliation, legal notices and campaign figures have been approved.
