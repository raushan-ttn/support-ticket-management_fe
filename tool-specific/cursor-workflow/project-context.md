# Cursor Project Context — fe-nextjs

> **Canonical assessment docs moved to repo root.** This file is a short pointer for agents and older links.

| Need | Read |
|------|------|
| Architecture ADRs, stack, file map | [`design-notes.md`](../../design-notes.md) |
| Living Cursor config (rules, prompts, skills) | [`.cursor/README.md`](../../.cursor/README.md) |
| Always-applied conventions | [`.cursor/rules/core-architecture.mdc`](../../.cursor/rules/core-architecture.mdc) |
| Implementation checklist | [`.cursor/skills/implementation/SKILL.md`](../../.cursor/skills/implementation/SKILL.md) |
| Run + doc map | [`README.md`](../../README.md) |
| Features + gaps | [`requirements-analysis.md`](../../requirements-analysis.md), [`acceptance-criteria.md`](../../acceptance-criteria.md) |

Condensed briefing: Next.js 16 App Router frontend; RSC by default; all client API via `tmsFetch`; JWT in httpOnly cookie; RTK Query `injectEndpoints` on a single `baseApi`.
