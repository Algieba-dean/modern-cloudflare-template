# modern-cloudflare-template

This template pairs a Vite React app with Cloudflare Pages Functions and Hono.
It mirrors the engineering posture of `modern-python-template`: fast package
management, one integrated formatter-linter, strict type checking, automated
quality gates, and repository governance defaults.

## Local Development

```bash
pnpm install
pnpm dev
```

## Quality Gate

```bash
pnpm run ci
```

## Cloudflare Runtime

```bash
pnpm build
pnpm pages:dev
```

The starter API route is `/api/health`.
