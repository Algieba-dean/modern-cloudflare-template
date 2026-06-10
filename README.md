# modern-cloudflare-template

A strict frontend/full-stack template aligned with
`Algieba-dean/modern-python-template`: fast package management, one modern
formatter-linter, strict type checking, and Cloudflare-native deployment.

## Toolchain

- Package manager: pnpm
- Frontend: Vite, React, TypeScript
- API runtime: Cloudflare Pages Functions with Hono
- Lint and format: Biome
- Tests: Vitest and Testing Library
- Deployment: Cloudflare Pages

## Quick Start

```bash
corepack enable
pnpm install
pnpm dev
```

Run the full local quality gate:

```bash
pnpm run ci
```

Run the Cloudflare Pages runtime locally:

```bash
pnpm build
pnpm pages:dev
```

The API health endpoint is available at `/api/health`.

## Create a New Project

After creating a repository from this template, initialize the copied project:

```bash
node init_project.js
pnpm install
```

The script updates project name, author metadata, visible template text, and
Cloudflare Wrangler configuration, then removes itself.

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start Vite development server |
| `pnpm build` | Type-check and build static assets |
| `pnpm preview` | Preview the Vite production build |
| `pnpm pages:dev` | Run Cloudflare Pages locally from `dist` |
| `pnpm cf-typegen` | Generate Cloudflare binding types |
| `pnpm lint` | Run Biome checks |
| `pnpm lint:fix` | Apply Biome safe fixes and formatting |
| `pnpm format` | Format with Biome |
| `pnpm type-check` | Run TypeScript in strict no-emit mode |
| `pnpm test` | Run unit tests |
| `pnpm test:coverage` | Run unit tests with coverage |
| `pnpm docs:build` | Build the VitePress documentation site |
| `pnpm tools:install` | Install bundled agent tooling helpers |
| `pnpm run ci` | Run lint, type-check, tests, and build |

## Cloudflare Pages

In the Cloudflare Pages dashboard:

- Build command: `pnpm build`
- Build output directory: `dist`
- Runtime API directory: `functions`

Use `wrangler.toml` for local compatibility date, environment variables, and
resource binding documentation. Uncomment and fill the KV or D1 examples when a
project needs those resources.

## Agent Tooling

This template includes agent tooling under `agent-tools/` and a bundled skill
under `skills/modern-cloudflare-template`.

```bash
pnpm tools:install
```

Use `agent-tools/mcp/codex-config.example.toml` or
`.mcp.json` as the starting point for MCP setup. Recommended servers are
Context7 for library docs, Playwright for browser verification, and OpenAI
Developer Docs for OpenAI API work.
