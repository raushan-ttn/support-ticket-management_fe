# Reflection — fe-nextjs AI-assisted development

## What was built

A Next.js 16 App Router frontend for support ticket management, integrated with a separate backend API:

- Auth: login, httpOnly JWT cookie, `AuthWrapper` route guards
- Shell: role-aware sidebar + header dashboard layout
- Tickets: list with stats and URL status filters, detail with comments, create with type/sub-type and screenshots
- Actions: status transitions and assign (role-gated)
- Profile: `/user/me` via live `getMe`
- Infrastructure: `tmsFetch` Server Action interceptor, RTK Query feature services, Zod validation, API ↔ UI mappers

Work was sequenced through ten feature plans under [`.cursor/plans/`](.cursor/plans/). Index: [implementation-plan.md](implementation-plan.md). Checklist and gaps: [acceptance-criteria.md](acceptance-criteria.md). Architecture: [design-notes.md](design-notes.md).

## AI strengths

- **Planning discipline** — `/plan` forced rendering strategy, affected files, and risks before code; reduced thrash on App Router boundaries.
- **Convention adherence** — always-applied rules kept RSC-by-default, `@/` imports, and `injectEndpoints` patterns consistent across milestones.
- **Boilerplate and wiring** — RTK Query services, Zod schemas, SCSS modules, and MUI + react-hook-form forms were fast to scaffold once a plan existed.
- **Architecture articulation** — the `tmsFetch` design (client → RTK → Server Action → backend) was clear enough to reuse for every endpoint.
- **Debugging structure** — `/maintain` + debugging skill encouraged reproduce → classify → minimal fix (e.g. enum mappers instead of rewriting the UI). See [debugging-notes.md](debugging-notes.md).

## AI weaknesses

- **API contract drift** — early UI used lowercase status/priority and numeric IDs; live Swagger used UPPERCASE enums and UUIDs. AI sometimes mirrored the UI layer until corrected with `ticket-mappers.ts`.
- **Over-eager client boundaries** — tendency to mark whole pages `'use client'` “to be safe”; human review pushed the boundary down (RSC page + Client leaf). See [review-fixes.md](review-fixes.md).
- **Stale artifacts** — mock JSON and outdated plan frontmatter were not always cleaned up after live integration.
- **Incomplete product polish** — header search and duration filters were easy to leave as UI-only without an explicit “wire or remove” gate.
- **Invented endpoints** — without Swagger in context, AI could propose paths that did not match the backend; the endpoints update plan had to re-anchor on real docs.

## Validation approach

1. **Automated gates** — `npx tsc --noEmit`, `npm run lint`, `npm run build` (per [`.cursor/skills/release/SKILL.md`](.cursor/skills/release/SKILL.md)).
2. **Manual E2E** — login, list, filter, detail, comment, create, status/assign, logout (per [test-strategy.md](test-strategy.md)).
3. **Auth checks** — cookie httpOnly, no token in Redux, unauthenticated `/tickets` redirect, no browser→backend direct calls.
4. **`/review`** — convention and security findings against rules before treating a milestone as done ([code-review-notes.md](code-review-notes.md)).

No automated unit/E2E runner is configured yet — that remains a deliberate gap ([tests/README.md](tests/README.md)).

## Reusable artifacts worth keeping

| Artifact | Why |
|----------|-----|
| `.cursor/` SDLC (rules + prompts + skills) | Repeatable Plan → Build → Review → Release loop |
| `tmsFetch` + `baseApi` pattern | Secure, CORS-free client API access |
| Zod in `transformResponse` + shared form schemas | Single contract surface for API and forms |
| `ticket-mappers.ts` | Explicit UI/API boundary for enums and fields |
| Feature plans in `.cursor/plans/` | Auditable history of decisions |

## What I would do differently

1. **Lock the API contract earlier** — generate or hand-write Zod from Swagger before building list/detail UI, to avoid mock→live rewrites.
2. **Delete mocks in the same PR** that switches to live data.
3. **Add a minimal Playwright smoke suite** once the happy path stabilized.
4. **Treat “UI-only controls” as open issues** in the plan risks section so they do not silently ship.
5. **Keep plan frontmatter status honest** — update early plans when later milestones supersede their todos.
