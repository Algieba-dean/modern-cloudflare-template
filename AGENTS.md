# Agent Guide

Use `skills/modern-cloudflare-template` for work in this repository.

## Required Workflow

1. Read nearby code and project config before editing.
2. Use `pnpm` only.
3. Use Biome for linting, formatting, and import organization.
4. Keep TypeScript strict.
5. Verify frontend UI changes in a browser when feasible.
6. Keep generated artifacts out of commits.

## Common Commands

```bash
pnpm install
pnpm lint
pnpm type-check
pnpm test
pnpm run ci
pnpm test:coverage
pnpm docs:build
```

## Agent Tooling

- Project skill: `skills/modern-cloudflare-template`
- MCP examples: `.mcp.json` and `agent-tools/mcp/`
- Recommended external skills: `agent-tools/skills/recommended-skills.md`

Install local Codex helper skill:

```bash
pnpm tools:install
```
