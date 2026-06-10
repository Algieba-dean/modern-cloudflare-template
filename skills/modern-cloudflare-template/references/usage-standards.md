# Usage Standards

## Tooling Rules

- Use `pnpm`; do not introduce npm, Yarn, or mixed lockfiles.
- Keep `pnpm-lock.yaml` committed and updated after dependency changes.
- Use Biome as the only formatter/linter/import sorter. Do not add Prettier or
  ESLint unless the user explicitly requires a plugin Biome cannot cover.
- Keep TypeScript strict. Do not weaken `strict`, `noEmit`, or module settings
  to silence errors.
- Keep Cloudflare runtime types available through `@cloudflare/workers-types`
  and `wrangler types` when bindings are added.

## Project Layout

- `src/`: frontend source.
- `src/components/`: reusable React components.
- `src/styles/`: global styles and app-level CSS.
- `functions/api/[[route]].ts`: Hono API entry for Cloudflare Pages
  Functions.
- `public/`: static assets copied by Vite.
- `tests/`: Vitest and Testing Library tests.
- `docs/`: VitePress documentation.
- `.github/`: CI, labels, issue templates, release automation, and repository
  governance.

## Frontend Standards

- Prefer accessible semantic HTML over ARIA patches.
- Keep UI dense, practical, and task-focused for operational tools.
- Use `lucide-react` icons for UI controls when an icon exists.
- Do not add decorative gradients/orbs or nested card layouts.
- Keep responsive constraints explicit for fixed-format UI elements.
- Do not scale font size directly with viewport width; use stable type scales
  and container constraints.
- Text must not overflow or overlap at mobile and desktop widths.

## React And TypeScript

- Prefer named exports for components.
- Type props explicitly with `type` aliases.
- Avoid `any`; model data and Cloudflare bindings explicitly.
- Keep side effects out of components unless they are UI lifecycle concerns.
- Do not add app-wide state libraries until local state, context, or URL state is
  insufficient.

## Hono And Cloudflare Pages Functions

- Keep API routes under `/api` by using `basePath("/api")`.
- Type environment bindings with a `Bindings` type near the function entry.
- Keep CORS narrow in templates and broaden it only for an actual deployment
  need.
- Add KV/D1/R2 bindings to `wrangler.toml`, update types, and document local
  setup when adding Cloudflare resources.
- Verify Cloudflare behavior with `pnpm build` followed by `pnpm pages:dev`
  when API/runtime code changes.

## Testing And Coverage

- Use Vitest for unit tests and Testing Library for React behavior.
- Test user-visible behavior, not implementation details.
- Keep coverage focused on source files. Do not include `init_project.js`,
  generated files, build output, or Cloudflare glue code unless explicitly
  tested.
- Run `pnpm test:coverage` before changing Codecov or coverage settings.

## Documentation

- Update `README.md` for user-facing setup and command changes.
- Update `docs/` for durable guides or reference material.
- Run `pnpm docs:build` after docs or VitePress config changes.
- Keep docs concise and command examples copy-pasteable.

## Repository Governance

- Keep `.github/labels.yml` and `.github/labeler.yml` aligned.
- Keep PR checklist commands current with `package.json`.
- If a new top-level area is added, consider updating labels, labeler rules,
  docs, and README.
- Do not copy Python-only workflows such as PyPI publish into this frontend
  template.

## Generated Files

Do not keep these after local validation unless explicitly requested:

- `dist/`
- `coverage/`
- `.wrangler/`
- `.playwright-mcp/`
- `docs/.vitepress/dist/`
- `docs/.vitepress/cache/`
