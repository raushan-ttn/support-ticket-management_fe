# Cursor Project Context — fe-nextjs

Condensed agent briefing for the Support Ticket Management Next.js frontend.
Living configuration lives in [`.cursor/README.md`](../../.cursor/README.md) — this file is a submission-oriented summary.

## Stack

| Concern | Tool | Notes |
|---------|------|-------|
| Framework | Next.js 16 App Router | RSC by default |
| Language | TypeScript strict | `@/*` → `./src/*` |
| UI | MUI v9 + `@mui/material-nextjs` | `AppRouterCacheProvider` in root layout |
| Client API state | Redux Toolkit + RTK Query | Per-feature `*-api.ts` via `injectEndpoints` |
| HTTP interceptor | `src/lib/tms-fetch.ts` | `'use server'` — all RTK Query requests |
| Auth token | httpOnly cookie via `src/lib/cookies.ts` | Server-side only — never client-accessible |
| Forms | react-hook-form + Zod + `Controller` | MUI inputs via Controller |
| Styles | SCSS Modules + Tailwind v4 | Abstracts auto-injected |

## Non-negotiable invariants

From [`.cursor/rules/core-architecture.mdc`](../../.cursor/rules/core-architecture.mdc):

1. **RSC by default** — add `'use client'` only for hooks, events, browser APIs, or client-only libs.
2. **Push the client boundary down** — pages stay Server Components that render small Client leaves.
3. **All client API calls go through `tmsFetch`** — `baseApi` → `tmsFetch` → backend. Browser never calls the backend directly (no CORS).
4. **Auth token stays in httpOnly cookie** — never `localStorage`, never Redux, never `document.cookie`.
5. **RTK Query is client-only** — Server Components use `async` + `fetch()` with Bearer from `getAuthCookie()`.
6. **One `createApi`** — feature services use `injectEndpoints` on `baseApi`; register via side-effect imports in `src/lib/store/index.ts`.
7. **Route guards per feature** — `AuthWrapper` in feature `layout.tsx` (e.g. `/tickets`, `/user`); root layout stays public.

## File layout map

```
src/
  actions/              # setAuthCookieAction, logoutAction
  app/                  # App Router pages/layouts
  components/
    AuthWrapper/        # async RSC route guard
    DashboardWrapper/   # Sidebar + Header shell
    LoginForm/
    TicketsPage/
    TicketDetailPage/
    UserProfile/
    common/             # StatCard, TicketListItem, CommentSection, …
  constants/            # API_ENDPOINTS, ticket-categories, sidebar-nav
  lib/
    tms-fetch.ts        # Global server-side HTTP interceptor
    cookies.ts          # httpOnly cookie helpers
    ticket-mappers.ts   # API ↔ UI enum/field mapping
    store/              # makeStore, authSlice, StoreProvider
  services/             # auth-api, ticket-api, comment-api, attachment-api, baseApi
  types/                # Zod schemas + inferred types
```

## Data flow

```
Client Component (RTK Query hook)
  → baseApi (custom baseQueryFn)
  → tmsFetch ('use server')
  → getAuthCookie() → Authorization: Bearer
  → Backend API (NEXT_PUBLIC_API_BASE_URL)
```

## Start here (for agents)

1. [`.cursor/README.md`](../../.cursor/README.md) — SDLC prompts, personas, skills wiring
2. [`.cursor/rules/core-architecture.mdc`](../../.cursor/rules/core-architecture.mdc) — always-applied conventions
3. [`.cursor/skills/implementation/SKILL.md`](../../.cursor/skills/implementation/SKILL.md) — build order checklist
4. Root [`README.md`](../../README.md) — run instructions and architecture overview
5. [`spec.md`](./spec.md) — delivered features and known gaps
