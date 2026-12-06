# Contributing to Web4

Thank you for wanting to help build the human internet. Fittingly, we have one unusual rule:

> **Contributions must be written by a human.** Generated code, generated docs and generated
> issue text will be closed. Autocomplete for a variable name is fine; a model writing your PR is not.
> If you are unsure, say what tools you used in the PR description — honesty is always fine.

## Getting started

```bash
git clone https://github.com/soflomart/proof-of-humanity.git
cd proof-of-humanity
npm install          # only dev tooling: typescript + @types/node
npm test             # node:test, ~1s, zero runtime dependencies
npm run typecheck
```

Requirements: **Node.js ≥ 22.18** (native TypeScript type-stripping — no build step).

## Repository rules

* Erasable TypeScript only (`erasableSyntaxOnly`): no enums, namespaces or parameter properties.
* **Zero runtime dependencies.** Crypto comes from `node:crypto`; HTTP from `node:http`.
* Every package has tests in `packages/<name>/test`. New behaviour needs a test.
* Protocol-visible changes need an RFC in `specs/` first.

## Commit style

We use [Conventional Commits](https://www.conventionalcommits.org): `feat(sieve): …`, `fix(vault): …`, `docs: …`.

## Where to start

Look for issues labelled `good first issue` or `help wanted`, or pick something from [ROADMAP.md](ROADMAP.md).
