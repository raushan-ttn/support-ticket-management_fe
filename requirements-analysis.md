# Requirements Analysis — fe-nextjs

Support Ticket Management frontend: a Next.js 16 App Router client for a separate backend API.

Run instructions: [README.md](README.md). Acceptance checks: [acceptance-criteria.md](acceptance-criteria.md).

## Problem statement

Support agents and admins need a secure web UI to authenticate, browse and filter tickets, open detail, create tickets, post comments, change status / assign (role-gated), and view their profile — without exposing JWT tokens to the browser or calling the backend directly from the client (CORS-free via Server Actions).

## User roles

| Role | Capabilities (frontend) |
|------|-------------------------|
| `AGENT` | Own tickets, comments, status transitions as allowed by API |
| `ADMIN` | Same + assign ticket, admin nav items from sidebar JSON |

## Functional requirements

### Auth

- Email/password login against backend `POST /api/v1/auth/login`
- JWT stored in httpOnly cookie (server-only); user object may live in Redux
- Unauthenticated access to `/tickets/**` and `/user/**` redirects to login
- Logout clears cookie and Redux user

### Tickets

- List tickets with stat cards (open / in-progress / closed)
- URL status filters: `/tickets`, `/tickets/status/[status]`
- Ticket detail by UUID id
- Create ticket with type / sub-type and optional screenshots
- Status transition and assign controls (role-gated)

### Comments

- List comments on ticket detail
- Create comment with validated message

### Profile

- `/user/me` shows current user via `GET /api/v1/auth/me`

### Navigation shell

- Dashboard layout: Sidebar + Header
- Role-based sidebar items from JWT role → nav JSON (`ADMIN` / `AGENT`)

## Non-functional requirements

| Concern | Requirement |
|---------|-------------|
| Rendering | RSC by default; push `'use client'` down to interactive leaves |
| API access | All client API calls via RTK Query → `tmsFetch` (`'use server'`) → backend |
| Auth token | httpOnly cookie only — never `localStorage`, Redux, or `document.cookie` |
| Validation | Zod schemas for request/response shapes; forms via react-hook-form + Zod |
| Typing | TypeScript strict; `@/` imports; no `any` |
| Styles | SCSS Modules + Tailwind v4; MUI v9 for interactive UI |

## Out of scope for this frontend

- Backend implementation / database schema / migrations
- Automated E2E (Playwright) or unit test runner (not configured yet)
- Public marketing pages
- Header search wired to list query (UI present; deferred)
- Full attachment download/delete UX beyond create-ticket screenshots (service exists; UX partial)

## Known gaps (honest)

| Gap | Detail |
|-----|--------|
| No automated tests | Manual verification only — see [test-strategy.md](test-strategy.md) |
| Header search | UI present; not wired to list query |
| Duration filter | UI-only on some screens |
| Orphan mock JSON | `src/data/my-tickets.json`, `src/data/ticket-detail.json` may remain after live-API migration |
| Segment `error.tsx` | Not consistently present on all routes |

## Related docs

- [acceptance-criteria.md](acceptance-criteria.md) — pass/fail checklist
- [implementation-plan.md](implementation-plan.md) — milestone order
- [design-notes.md](design-notes.md) — architecture decisions
- [api-contract.md](api-contract.md) — endpoints
- [tool-workflow.md](tool-workflow.md) — Cursor usage
