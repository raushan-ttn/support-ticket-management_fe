# Feature Spec Summary — fe-nextjs

> **Canonical assessment docs moved to repo root.** This file is a short pointer for agents and older links.

| Need | Read |
|------|------|
| Requirements, roles, gaps | [`requirements-analysis.md`](../../requirements-analysis.md) |
| Pass/fail checklist | [`acceptance-criteria.md`](../../acceptance-criteria.md) |
| Milestone plans | [`implementation-plan.md`](../../implementation-plan.md) |
| Run instructions | [`README.md`](../../README.md) |
| Cursor workflow | [`tool-workflow.md`](../../tool-workflow.md) |
| Living Cursor config | [`.cursor/README.md`](../../.cursor/README.md) |

Support Ticket Management frontend: Next.js 16 App Router client for a separate backend API. Authenticated agents and admins log in, browse/filter tickets, open detail, create tickets, comment, change status / assign (role-gated), and view profile via RTK Query → `tmsFetch` → backend.
