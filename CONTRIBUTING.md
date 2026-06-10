# Contributing

## Development Setup

Install dependencies with pnpm:

```bash
pnpm install
```

Run the local quality gate:

```bash
pnpm run ci
```

Optional pre-commit hooks:

```bash
pip install pre-commit
pre-commit install
```

## Branching

- `main` is the production branch.
- Use short feature branches such as `feat/add-auth`, `fix/api-health`, or
  `docs/update-cloudflare-guide`.

## Pull Requests

Before opening a PR:

1. Run `pnpm run ci`.
2. Add or update tests when behavior changes.
3. Update docs when setup, deployment, or public behavior changes.
4. Use a Conventional Commit style PR title, such as `feat: add D1 example`.

PRs are automatically labeled by changed files. Release notes are drafted from
merged PR labels.

## Code Standards

- Package manager: pnpm
- Formatter and linter: Biome
- Type checker: TypeScript strict mode
- Test runner: Vitest
- Runtime target: Cloudflare Pages Functions
