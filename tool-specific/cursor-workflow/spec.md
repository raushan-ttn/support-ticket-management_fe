# Feature Spec Summary — fe-nextjs

Support Ticket Management frontend: Next.js 16 App Router client for a separate backend API.

Run instructions: see root [`README.md`](../../README.md).

## Purpose

Authenticated agents and admins can log in, browse and filter tickets, open ticket detail, create tickets, post comments, change status / assign (role-gated), and view their profile — all via RTK Query → `tmsFetch` → backend.

## Delivered features

Derived from completed [`.cursor/plans/`](../../.cursor/plans/) work:

| Area | Status | Notes |
|------|--------|-------|
| Login (email/password) | Done | `LoginForm` + httpOnly cookie via `setAuthCookieAction` |
| Route guard | Done | `AuthWrapper` on `/tickets` and `/user` layouts |
| `tmsFetch` interceptor | Done | All RTK Query traffic server-side |
| Dashboard shell | Done | `DashboardWrapper` (Sidebar + Header) |
| Ticket list + stats | Done | Live `useGetTicketsQuery`; status filter routes |
| URL status filters | Done | `/tickets`, `/tickets/status/[status]` |
| Ticket detail | Done | Live `useGetTicketByIdQuery` (UUID ids) |
| Comments | Done | List + create via `comment-api` |
| Create ticket | Done | Form with type/sub-type, optional screenshots |
| Status / assign actions | Done | Role-gated on detail page |
| Role-based sidebar | Done | JWT role → nav JSON (`ADMIN` / `AGENT`) |
| Profile (`/user/me`) | Done | `useGetMeQuery` |
| API endpoint catalog | Done | `API_ENDPOINTS` aligned to backend Swagger |
| Zod response validation | Done | Schemas in `src/types/` + `ticket-mappers.ts` |

## Known gaps (honest)

| Gap | Detail |
|-----|--------|
| No automated tests | Manual verification only — see [`.cursor/skills/testing/SKILL.md`](../../.cursor/skills/testing/SKILL.md) |
| Header search | UI present; not wired to list query |
| Duration filter | UI-only on some screens |
| Orphan mock JSON | `src/data/my-tickets.json`, `src/data/ticket-detail.json` may still exist after live-API migration |
| Segment `error.tsx` | Not consistently present on all routes |
| Attachment API | Service exists; full upload UX beyond create-ticket screenshots may be partial |
| Login plan frontmatter | Early login plan todos may still show `pending` even though features shipped via later plans |

## Roles

| Role | Capabilities (frontend) |
|------|-------------------------|
| `AGENT` | Own tickets, comments, status transitions as allowed by API |
| `ADMIN` | Same + assign ticket, admin nav items from sidebar JSON |

## Out of scope for this frontend

- Backend implementation / DB schema
- Automated E2E (Playwright) or unit test runner (not configured yet)
- Public marketing pages

## Related assessment docs

- [`tool-workflow.md`](../../tool-workflow.md) — how Cursor was used
- [`ai-prompts/`](../../ai-prompts/) — curated session prompts
- [`project-context.md`](./project-context.md) — agent briefing
