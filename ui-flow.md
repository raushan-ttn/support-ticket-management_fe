# UI Flow — fe-nextjs

App Router routes and primary user journeys.

## Routes

| URL | File | Guard |
|-----|------|-------|
| `/` | `src/app/page.tsx` | Public (login) |
| `/tickets` | `src/app/tickets/page.tsx` | `AuthWrapper` via tickets layout |
| `/tickets/status/[status]` | `src/app/tickets/status/[status]/page.tsx` | Auth |
| `/tickets/[id]` | `src/app/tickets/[id]/page.tsx` | Auth (UUID) |
| `/user/me` | `src/app/user/me/page.tsx` | `AuthWrapper` via user layout |

Layouts:

- `src/app/layout.tsx` — root providers (public)
- `src/app/tickets/layout.tsx` — auth + `DashboardWrapper`
- `src/app/user/layout.tsx` — auth + dashboard shell

## Happy path

```mermaid
flowchart TD
  login["/ login"]
  tickets["/tickets list + stats"]
  filter["/tickets/status/slug"]
  detail["/tickets/id detail"]
  create["Create ticket form"]
  comment["Post comment"]
  profile["/user/me"]
  logout["Logout"]

  login -->|valid credentials| tickets
  tickets --> filter
  tickets --> detail
  tickets --> create
  filter --> detail
  detail --> comment
  tickets --> profile
  profile --> logout
  tickets --> logout
  logout --> login
```

## Auth redirect flow

```mermaid
flowchart LR
  unauth["Visit /tickets or /user"]
  guard["AuthWrapper getAuthCookie"]
  loginPage["redirect /"]
  ok["Render children + DashboardWrapper"]

  unauth --> guard
  guard -->|no cookie| loginPage
  guard -->|cookie present| ok
```

## Role-based navigation

- JWT / user `role` selects sidebar entries from nav JSON (`ADMIN` vs `AGENT`).
- ADMIN sees assign controls and admin nav items; AGENT sees agent-capable actions only.

## Key UI surfaces

| Surface | Component | Interactivity |
|---------|-----------|---------------|
| Login | `LoginForm` | Client — RTK mutation + cookie action |
| Shell | `DashboardWrapper` / Sidebar / Header | Client where needed |
| List | `TicketsPage` / `TicketList` / `StatCard` | Client — RTK Query |
| Detail | `TicketDetailPage` / `TicketDetailCard` / `CommentSection` | Client |
| Create | `CreateTicketForm` | Client — form + mutation |
| Profile | `UserProfile` | Client — `useGetMeQuery` |

## Deferred UI

- Header search: present, not wired to list query
- Duration filter: UI-only on some screens

See [acceptance-criteria.md](acceptance-criteria.md).

## Related docs

- [requirements-analysis.md](requirements-analysis.md)
- [design-notes.md](design-notes.md)
- [api-contract.md](api-contract.md)
