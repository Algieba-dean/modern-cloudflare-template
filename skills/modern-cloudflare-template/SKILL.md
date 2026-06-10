---
name: modern-cloudflare-template
description: Use when creating, initializing, modifying, reviewing, or shipping projects based on this Vite + React + TypeScript + Hono + Cloudflare Pages frontend/full-stack template. Covers template conventions, required commands, repository governance, docs, CI, Cloudflare workflow, and quality gates.
metadata:
  short-description: Work with the Cloudflare frontend template
---

# Modern Cloudflare Template

Use this skill for any task inside a project generated from this template or
when creating a new project that should follow the same standards.

## Core Posture

- Package manager: `pnpm` only.
- Frontend: Vite, React, TypeScript strict mode.
- API: Cloudflare Pages Functions with Hono in `functions/`.
- Quality: Biome for lint/format/import sorting, TypeScript for types, Vitest
  for tests.
- Deployment target: Cloudflare Pages, static output from `dist`.
- Repository standard: community files, issue/PR templates, labels,
  Dependabot, Release Drafter, semantic PR checks, docs publishing, and stale
  issue automation should stay intact.

## First Steps In A Repo

1. Inspect `package.json`, `biome.json`, `tsconfig.json`, `vite.config.ts`,
   `wrangler.toml`, and current files touched by the request.
2. Use existing project patterns before adding new libraries or abstractions.
3. Prefer small, scoped changes. Keep generated artifacts out of commits:
   `dist/`, `coverage/`, `.wrangler/`, `.playwright-mcp/`, and
   `docs/.vitepress/dist/`.
4. Run the narrowest useful checks while iterating, then run the required
   quality gate before finishing.

## Required Commands

- Install: `pnpm install`
- Dev frontend: `pnpm dev`
- Cloudflare local runtime: `pnpm build` then `pnpm pages:dev`
- Lint/format: `pnpm lint` or `pnpm lint:fix`
- Type check: `pnpm type-check`
- Tests: `pnpm test`
- Coverage: `pnpm test:coverage`
- Full quality gate: `pnpm run ci`
- Docs: `pnpm docs:dev`, `pnpm docs:build`, `pnpm docs:preview`

Remember: `pnpm ci` is a pnpm reserved command. Use `pnpm run ci`.

## When More Detail Is Needed

- Read [usage-standards.md](references/usage-standards.md) for coding,
  configuration, testing, documentation, and repository governance rules.
- Read [workflow.md](references/workflow.md) for project initialization,
  feature development, Cloudflare local debugging, release, and deployment
  workflows.

## Completion Checklist

Before reporting done:

1. Run `pnpm lint` after file edits.
2. Run `pnpm type-check` after TypeScript or config changes.
3. Run `pnpm test` after behavior changes.
4. Run `pnpm run ci` for broad changes or before finalizing template updates.
5. Run `pnpm docs:build` when docs or VitePress config changes.
6. Run `pnpm test:coverage` when tests/coverage/Codecov config changes.
7. Remove generated artifacts before finishing unless the user explicitly wants
   them kept.
