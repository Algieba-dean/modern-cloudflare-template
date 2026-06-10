# Workflow

## Create A New Project From The Template

1. Create a repository from the GitHub template.
2. Clone it locally.
3. Run:

```bash
node init_project.js
pnpm install
pnpm run ci
```

The init script replaces template project metadata across the repository and
then deletes itself.

## Standard Feature Workflow

1. Read the touched area and nearby patterns.
2. Implement the smallest scoped change.
3. Add or update tests when behavior changes.
4. Update docs if commands, setup, deployment, or public behavior changes.
5. Run:

```bash
pnpm lint
pnpm type-check
pnpm test
```

6. For broad changes, run:

```bash
pnpm run ci
```

## Frontend Development

Use Vite for fast UI iteration:

```bash
pnpm dev
```

Before finalizing UI changes, inspect the app in a browser when feasible and
check desktop/mobile responsiveness for overlap, overflow, and broken visual
states.

## Cloudflare API Development

For API or binding changes:

1. Update `functions/api/[[route]].ts`.
2. Update `wrangler.toml` for bindings or vars.
3. Regenerate Cloudflare types when needed:

```bash
pnpm cf-typegen
```

4. Build the frontend and run the Cloudflare Pages runtime locally:

```bash
pnpm build
pnpm pages:dev
```

5. Verify affected `/api/*` routes in the Pages runtime, not only in Vite.

## Documentation Workflow

For docs changes:

```bash
pnpm docs:build
```

Use `pnpm docs:dev` only when live preview is useful.

## CI And Release Workflow

- CI runs `pnpm run ci` and uploads coverage through Codecov when configured.
- Dependabot groups npm and GitHub Actions updates weekly.
- PR Labeler assigns area labels from changed files.
- Semantic PR validates Conventional Commit style PR titles.
- Release Drafter builds release notes from merged PR labels.
- Label Sync can overwrite default GitHub labels with `.github/labels.yml`.

## Cloudflare Pages Deployment

In Cloudflare Pages:

- Build command: `pnpm build`
- Build output directory: `dist`
- Functions directory: `functions`

Do not add local deploy scripts unless the user explicitly wants CLI-driven
deployment. The default workflow is GitHub-connected Cloudflare Pages
deployment on push.

## Template Maintenance Workflow

When updating the template itself:

1. Keep `README.md`, `docs/reference.md`, and this skill aligned with
   `package.json` scripts.
2. If a dependency or workflow changes, update CI and pre-commit hooks if
   needed.
3. Run:

```bash
pnpm lint
pnpm run ci
pnpm test:coverage
pnpm docs:build
```

4. Remove generated artifacts:

```bash
rm -rf dist coverage docs/.vitepress/dist docs/.vitepress/cache
```

## Agent Tooling Workflow

This template ships a project-specific skill and MCP examples:

- `skills/modern-cloudflare-template`
- `.mcp.json`
- `agent-tools/mcp/codex-config.example.toml`
- `agent-tools/mcp/mcp.json`
- `agent-tools/skills/recommended-skills.md`

Install the bundled Codex skill locally with:

```bash
pnpm tools:install
```

Recommended MCP servers:

- Context7 for current framework/library documentation.
- Playwright for browser inspection and UI verification.
- OpenAI Developer Docs for OpenAI API work.
- Cloudflare API MCP through the Cloudflare plugin or official Cloudflare MCP
  setup when managing Cloudflare resources.
