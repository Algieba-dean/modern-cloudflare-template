# Recommended Agent Skills

Install these skills for projects generated from this template.

## Included In This Repository

- `skills/modern-cloudflare-template`: project-specific workflow for this Vite,
  React, Hono, TypeScript, Biome, and Cloudflare Pages template.

## Recommended External Skills

- `cloudflare/skills`: Cloudflare Workers, Pages, Wrangler, D1, KV, R2,
  Durable Objects, Agents SDK, Web Performance, and MCP-on-Cloudflare guidance.
- `vercel-labs/agent-skills`: React/frontend guidance when available in your
  agent environment.
- `openai/skills`: curated development skills when a task needs specialized
  docs, testing, or review workflows.

Prefer official or high-reputation skill sources. Do not vendor third-party
skills into this repository unless they are small, audited, and directly needed
by the template.

## Install Commands

Install the bundled project skill for Codex:

```bash
node scripts/install-agent-tools.js --codex
```

Install Cloudflare skills through the Skills CLI:

```bash
npx skills add https://github.com/cloudflare/skills -g -y
```

Restart your agent after installing skills.
