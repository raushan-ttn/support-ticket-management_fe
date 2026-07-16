# Design Notes — fe-nextjs

Architecture decisions for the Support Ticket Management Next.js frontend.

Living Cursor config: [.cursor/README.md](.cursor/README.md). Stack invariants: [.cursor/rules/core-architecture.mdc](.cursor/rules/core-architecture.mdc).

## Stack

| Concern | Tool | Notes |
|---------|------|-------|
| Framework | Next.js 16 App Router | RSC by default |
| Language | TypeScript strict | `@/*` → `./src/*` |
| UI | MUI v9 + `@mui/material-nextjs` | `AppRouterCacheProvider` in root layout |
| Client API state | Redux Toolkit + RTK Query | Per-feature `*-api.ts` via `injectEndpoints` |
| HTTP interceptor | `src/lib/tms-fetch.ts` | `'use server'` — all RTK Query requests |
| Auth token | httpOnly cookie via `src/lib/cookies.ts` | Server-side only |
| Forms | react-hook-form + Zod + `Controller` | MUI inputs via Controller |
| Styles | SCSS Modules + Tailwind v4 | Abstracts auto-injected |

## ADR: `tmsFetch` global interceptor

**Decision:** All client API traffic goes Client Component (RTK Query) → `baseApi` → `tmsFetch` (`'use server'`) → backend with Bearer from `getAuthCookie()`.

**Why:** Browser never calls the backend directly (no CORS). Auth token stays httpOnly. One place for GET/POST/PATCH/DELETE + FormData.

**Alternatives rejected:** Browser `fetch` to API (CORS + token exposure); Next.js Route Handlers as a proxy layer (extra hop; Server Actions sufficient).

```
Client Component (RTK Query hook)
  → baseApi (custom baseQueryFn)
    → tmsFetch ('use server')
      → getAuthCookie() → Authorization: Bearer
      → Backend API (NEXT_PUBLIC_API_BASE_URL)
```

## ADR: RSC-first, push client boundary down

**Decision:** Pages and layouts default to Server Components. Interactive surfaces (`LoginForm`, `TicketsPage`, list/detail clients) are Client leaves.

**Why:** Matches App Router model; avoids accidental client bundles; keeps route guards as async RSC (`AuthWrapper`).

## ADR: One `createApi` + `injectEndpoints`

**Decision:** Single `baseApi` in `src/services/baseApi.ts`; feature services inject endpoints; register via side-effect imports in `src/lib/store/index.ts`.

**Why:** Shared cache tags (`Ticket`, `Comment`), one interceptor path, consistent invalidation.

## ADR: httpOnly cookie auth + Redux user only

**Decision:** JWT in httpOnly cookie via Server Actions (`setAuthCookieAction` / `logoutAction`). Redux `authSlice` holds user object only — never the token.

**Why:** XSS cannot read the token from JS. Login uses `useLoginMutation` with `skipAuth`, then sets cookie on success.

## ADR: Zod + `ticket-mappers.ts`

**Decision:** Response/request schemas in `src/types/` mirror backend Swagger. UI uses lowercase status slugs and display shapes; API uses UPPERCASE enums and UUID strings. Mappers bridge the gap.

**Why:** Early UI mocked lowercase/numeric ids; live API used UPPERCASE + UUIDs. Explicit boundary prevents silent contract drift.

## ADR: Role-based sidebar from JSON

**Decision:** Sidebar nav entries come from JSON keyed by JWT role (`ADMIN` / `AGENT`).

**Why:** Nav differences without hardcoding role checks in every link component.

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
    common/
  constants/            # API_ENDPOINTS, ticket-categories
  lib/
    tms-fetch.ts
    cookies.ts
    ticket-mappers.ts
    store/
  services/             # auth-api, ticket-api, comment-api, attachment-api, baseApi
  types/                # Zod schemas + inferred types
```

## Related docs

- [api-contract.md](api-contract.md)
- [data-model.md](data-model.md)
- [ui-flow.md](ui-flow.md)
- [implementation-plan.md](implementation-plan.md)
