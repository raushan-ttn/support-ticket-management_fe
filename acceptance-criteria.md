# Acceptance Criteria — fe-nextjs

Derived from delivered work in [`.cursor/plans/`](.cursor/plans/) and [requirements-analysis.md](requirements-analysis.md).

Mark each criterion after verification. Prefer recording outcomes in [test-results.md](test-results.md).

## Delivered features

| Area | Criterion | Status |
|------|-----------|--------|
| Login | Email/password login; httpOnly cookie set via `setAuthCookieAction` | Done |
| Route guard | `AuthWrapper` on `/tickets` and `/user` layouts; unauthenticated users redirect to `/` | Done |
| `tmsFetch` | All RTK Query traffic goes through `'use server'` interceptor | Done |
| Dashboard shell | `DashboardWrapper` (Sidebar + Header) wraps protected pages | Done |
| Ticket list + stats | Live `useGetTicketsQuery`; stat cards reflect counts | Done |
| URL status filters | `/tickets` and `/tickets/status/[status]` filter by status slug | Done |
| Ticket detail | Live `useGetTicketByIdQuery` with UUID ids | Done |
| Comments | List + create via `comment-api` | Done |
| Create ticket | Form with type/sub-type, optional screenshots | Done |
| Status / assign | Role-gated controls on detail page | Done |
| Role-based sidebar | JWT role → nav JSON (`ADMIN` / `AGENT`) | Done |
| Profile | `/user/me` via `useGetMeQuery` | Done |
| API catalog | `API_ENDPOINTS` aligned to backend Swagger | Done |
| Zod validation | Schemas in `src/types/` + `ticket-mappers.ts` | Done |

## Manual smoke acceptance

- [ ] Unauthenticated `/tickets` redirects to login
- [ ] Login with valid credentials lands on `/tickets`; httpOnly cookie present
- [ ] Invalid login shows error; no cookie set
- [ ] Ticket list loads; status filter routes work
- [ ] Ticket detail loads by UUID; comments list and create work
- [ ] Create ticket succeeds with type/sub-type
- [ ] Status / assign work as allowed by role and API
- [ ] `/user/me` shows current user
- [ ] Logout clears cookie and Redux user
- [ ] JWT not visible in Redux DevTools or `document.cookie`
- [ ] No direct browser requests to backend (Network tab: calls stay same-origin / Server Actions)

## Automated gates

```bash
npx tsc --noEmit
npm run lint
npm run build
```

- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Production build passes

## Deferred / known gaps (not acceptance blockers for this submission)

| Item | Detail |
|------|--------|
| Automated unit/E2E tests | No test runner configured — see [test-strategy.md](test-strategy.md) |
| Header search | UI present; not wired to list query |
| Duration filter | UI-only on some screens |
| Orphan mock JSON | `src/data/my-tickets.json`, `src/data/ticket-detail.json` |
| Segment `error.tsx` | Not on every route |
| Attachment UX | Download/delete beyond create-ticket screenshots may be partial |

## Roles (acceptance context)

| Role | Must work |
|------|-----------|
| `AGENT` | Own tickets, comments, status transitions as allowed by API |
| `ADMIN` | Same + assign ticket; admin nav items visible |

## Related docs

- [requirements-analysis.md](requirements-analysis.md)
- [test-results.md](test-results.md)
- [pr-description.md](pr-description.md)
