# PR Description — Support Ticket Management Frontend

Submission-ready pull request body. Copy into GitHub/GitLab when opening the final PR.

---

## Summary

Next.js 16 App Router frontend for the Support Ticket Management system. Authenticated agents and admins can log in, manage tickets (list, filter, detail, create), post comments, transition status / assign (role-gated), and view their profile — all via RTK Query → `tmsFetch` (Server Action) → backend API, with JWT stored in an httpOnly cookie.

## Features delivered

- [x] Email/password login with httpOnly auth cookie
- [x] Route guards (`AuthWrapper`) on `/tickets/**` and `/user/**`
- [x] Dashboard shell (role-based Sidebar + Header)
- [x] Ticket list with stats and URL status filters
- [x] Ticket detail with comments
- [x] Create ticket (type / sub-type, optional screenshots)
- [x] Status transition and assign controls (role-gated)
- [x] Profile page (`/user/me`)
- [x] Live API integration with Zod validation and UI/API mappers

See [acceptance-criteria.md](acceptance-criteria.md) for the full checklist.

## Technical highlights

- **`tmsFetch`** — `'use server'` global interceptor; browser never calls the backend directly (no CORS)
- **RTK Query** — per-feature `injectEndpoints` on a single `baseApi` (`auth`, `ticket`, `comment`, `attachment`)
- **Auth** — JWT in httpOnly cookie; user object only in Redux `authSlice`
- **Zod** — request/response schemas in `src/types/`; `ticket-mappers.ts` for UPPERCASE API enums ↔ UI slugs and UUID ids
- **RSC-first** — pages default to Server Components; Client leaves for interactive surfaces
- **Cursor SDLC** — rules, prompts, and skills under `.cursor/` (see [tool-workflow.md](tool-workflow.md))

API surface: [api-contract.md](api-contract.md). Architecture: [design-notes.md](design-notes.md).

## Testing

Per [test-strategy.md](test-strategy.md), [`.cursor/skills/testing/SKILL.md`](.cursor/skills/testing/SKILL.md), and [`.cursor/skills/release/SKILL.md`](.cursor/skills/release/SKILL.md):

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Manual smoke (record in [test-results.md](test-results.md)):

- [ ] Unauthenticated `/tickets` redirects to login
- [ ] Login sets httpOnly cookie; `/tickets` loads
- [ ] List, status filter, detail, comment, create ticket
- [ ] Status / assign (as ADMIN where required)
- [ ] Logout clears cookie and Redux user
- [ ] No JWT in Redux or client-accessible storage

No automated unit/E2E runner is configured yet — see [tests/README.md](tests/README.md).

## Limitations / follow-ups

- Header search UI not wired to the list query
- Duration filter UI-only on some screens
- Orphan mock JSON under `src/data/` may remain after live-API migration
- Segment `error.tsx` not on every route
- Automated tests (Playwright/Jest) not yet added

## Screenshots

<!-- Attach: login, tickets list, ticket detail, create ticket, sidebar roles -->

_Add screenshots before merge._

## AI-assisted development

| Doc | Purpose |
|-----|---------|
| [`tool-workflow.md`](tool-workflow.md) | How Cursor was used across milestones |
| [`ai-prompts/`](ai-prompts/) | Curated SDLC + milestone prompts |
| [`requirements-analysis.md`](requirements-analysis.md) | Requirements |
| [`acceptance-criteria.md`](acceptance-criteria.md) | Acceptance checklist |
| [`reflection.md`](reflection.md) | Lessons learned |
| [`final-ai-usage-summary.md`](final-ai-usage-summary.md) | Usage metrics |
| [`review-fixes.md`](review-fixes.md) | Review remediations |

Living Cursor config: [`.cursor/README.md`](.cursor/README.md).
