# Reference

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start Vite development server |
| `pnpm build` | Type-check and build static assets |
| `pnpm pages:dev` | Run Cloudflare Pages locally from `dist` |
| `pnpm lint` | Run Biome checks |
| `pnpm lint:fix` | Apply Biome safe fixes and formatting |
| `pnpm type-check` | Run TypeScript strict checks |
| `pnpm test` | Run unit tests |
| `pnpm test:coverage` | Run unit tests with coverage |
| `pnpm run ci` | Run lint, type-check, tests, and build |
| `pnpm tools:install` | Install bundled agent tooling helpers |

## Runtime Layout

- `src/`: Vite React application.
- `functions/api/[[route]].ts`: Cloudflare Pages Functions API powered by Hono.
- `public/`: Static assets copied directly into the Vite build output.
- `docs/`: VitePress documentation site.
- `skills/`: Agent skills shipped with the template.
- `.mcp.json`: Root MCP configuration for compatible clients.
- `agent-tools/`: MCP examples and recommended agent tooling metadata.
