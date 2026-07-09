---
name: API Endpoints UI Integration
overview: Wire the complete `API_ENDPOINTS` catalog through RTK Query services into all ticket-related UI surfaces, replacing mock JSON with live API data, validating responses with Zod schemas mirroring backend Swagger, and fixing contract mismatches (UUID IDs, enum casing, field names).
todos:
  - id: zod-schemas
    content: Add Zod response/request schemas in src/types/ (ticket, comment, attachment, auth) mirroring backend Swagger shapes; use in RTK Query transformResponse
    status: completed
  - id: types-mappers
    content: Add ticket-mappers.ts for API ↔ UI enum/field mapping on top of Zod-inferred types (UUID strings, uppercase enums)
    status: completed
  - id: extend-services
    content: Extend ticket-api (STATUS, ASSIGN, fix files field), comment-api (message field), add attachment-api; register in store
    status: completed
  - id: tickets-page-live
    content: Replace TicketsPage mock data with useGetTicketsQuery, stat counts, TicketListItem mapping, mount CreateTicketForm
    status: completed
  - id: detail-page-live
    content: Replace TicketDetailPage mockData with useGetTicketByIdQuery (TICKETS.BY_ID) + Zod-validated TicketRow; fix [id]/page.tsx UUID param
    status: completed
  - id: comments-live
    content: Wire CommentSection to useGetCommentsQuery + useCreateCommentMutation with ticketId prop
    status: completed
  - id: actionables
    content: Add status transition and assign controls in TicketDetail using new mutations (role-gated)
    status: completed
  - id: profile-me
    content: Wire user/me page with useGetMeQuery client component
    status: completed
  - id: validate
    content: Manual E2E smoke test + lint/build on touched files
    status: completed
isProject: false
---

# Plan: API Endpoints → UI Integration

## Clarify

| Question            | Answer                                                                                                                                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| What it does        | Connects tickets list, detail, comments, create-ticket, login, and profile UI to the backend via `API_ENDPOINTS` → RTK Query → `tmsFetch` |
| Who uses it         | Authenticated users (employees/agents/admins) under `/tickets/*`                                                                          |
| Auth required?      | Yes — [`AuthWrapper`](src/components/AuthWrapper/index.tsx) already guards `/tickets` layout                                              |
| Data user-specific? | Yes — list/detail filtered by caller; **dynamic**, no static/ISR                                                                          |
| Interactivity       | Search, filters, stat-card nav, ticket nav, comment compose, status/assign actions                                                        |

**Architecture rule:** UI components never import `API_ENDPOINTS` directly. Constants flow through service files only (`auth-api`, `ticket-api`, `comment-api`, new `attachment-api`).

```mermaid
flowchart LR
  subgraph ui [Client Components]
    LoginForm
    TicketsPage
    TicketDetailPage
    CommentSection
    CreateTicketForm
  end
  subgraph services [RTK Query Services]
    authApi
    ticketApi
    commentApi
    attachmentApi
  end
  subgraph server [Server]
    tmsFetch
    cookies
  end
  subgraph constants [Constants]
    API_ENDPOINTS
  end
  ui --> services
  services --> API_ENDPOINTS
  services --> tmsFetch
  tmsFetch --> cookies
  tmsFetch --> backend[Backend API]
```

---

## Current Gap Analysis

[`src/constants/api-endpoints.ts`](src/constants/api-endpoints.ts) is **complete**. Gaps are in services and UI:

| Endpoint constant         | Service today                                                 | UI today                                                                                                                                                            |
| ------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AUTH.LOGIN`              | [`auth-api.ts`](src/services/auth-api.ts)                     | [`LoginForm`](src/components/LoginForm/index.tsx) — done                                                                                                            |
| `AUTH.ME`                 | `auth-api.ts`                                                 | [`user/me/page.tsx`](src/app/user/me/page.tsx) — stub                                                                                                               |
| `TICKETS.LIST` GET        | `ticket-api.ts`                                               | [`TicketsPage`](src/components/TicketsPage/index.tsx) uses mock JSON; [`TicketList`](src/components/TicketsPage/dependencies/TicketList/index.tsx) wired but unused |
| `TICKETS.CREATE` POST     | `ticket-api.ts`                                               | [`CreateTicketForm`](src/components/TicketsPage/dependencies/CreateTicketForm/index.tsx) wired but not rendered on page                                             |
| `TICKETS.BY_ID` GET       | `ticket-api.ts` (no response validation)                      | [`TicketDetailPage`](src/components/TicketDetailPage/index.tsx) **must drop `mockData`** and use `useGetTicketByIdQuery(ticketId)` with Zod-validated `TicketRow`   |
| `TICKETS.UPDATE` PATCH    | `ticket-api.ts`                                               | not wired to UI                                                                                                                                                     |
| `TICKETS.STATUS` PATCH    | **missing**                                                   | [`TicketDetail`](src/components/common/TicketDetailCard/dependencies/TicketDetail/index.tsx) displays status only                                                   |
| `TICKETS.ASSIGN` POST     | **missing**                                                   | TicketDetail displays assignee only                                                                                                                                 |
| `COMMENTS.LIST` GET       | `comment-api.ts` (via `BY_TICKET`)                            | [`CommentSection`](src/components/common/CommentSection/index.tsx) uses local state                                                                                 |
| `COMMENTS.CREATE` POST    | `comment-api.ts` (wrong body: `content` vs backend `message`) | CommentSection local state                                                                                                                                          |
| `COMMENTS.GET_SINGLE` GET | **missing**                                                   | not needed for main flows                                                                                                                                           |
| `ATTACHMENTS.DOWNLOAD`    | **missing**                                                   | no UI yet (defer unless attachments shown)                                                                                                                          |
| `ATTACHMENTS.DELETE`      | **missing**                                                   | no UI yet                                                                                                                                                           |

**Backend contract mismatches to fix during integration** (from `backend-node` Swagger):

- IDs are **UUID strings**, not numbers — update [`Ticket`](src/services/ticket-api.ts) types and route params in [`tickets/[id]/page.tsx`](src/app/tickets/[id]/page.tsx)
- Enums are **UPPERCASE** (`OPEN`, `IN_PROGRESS`, `LOW`, `URGENT`) — add mappers in `src/lib/ticket-mappers.ts`
- Create/update multipart field is **`files`**, not `attachments`
- Comment body field is **`message`**, not `content`; author is `createdByName`
- List response shape is `{ tickets, total, page, limit }` — already handled by [`list-response.ts`](src/lib/list-response.ts)
- **No backend DELETE** for tickets or comments — remove/disable `deleteTicket` / `deleteComment` from UI (keep service endpoints only if planned later)

### Mock data to remove (mandatory)

All live-API surfaces must stop importing mock JSON:

| Component                                                                                | Mock import today                       | Live replacement                                                |
| ---------------------------------------------------------------------------------------- | --------------------------------------- | --------------------------------------------------------------- |
| [`TicketsPage`](src/components/TicketsPage/index.tsx)                                    | `@/data/my-tickets.json`                | `useGetTicketsQuery` → `ticketListResultSchema`                 |
| [`TicketDetailPage`](src/components/TicketDetailPage/index.tsx)                          | `@/data/ticket-detail.json`             | `useGetTicketByIdQuery` via `TICKETS.BY_ID` → `ticketRowSchema` |
| [`CommentSection`](src/components/common/CommentSection/index.tsx)                       | local optimistic state seeded from mock | `useGetCommentsQuery` → `commentRowSchema[]`                    |
| [`CreateTicketForm`](src/components/TicketsPage/dependencies/CreateTicketForm/index.tsx) | inline Zod (wrong enums/limits)         | shared `createTicketSchema` from `src/types/ticket.ts`          |

---

## Zod Schemas (API Response Contract)

Move from ad-hoc `interface` types in service files to **Zod schemas in `src/types/`** that mirror backend Swagger (`TicketRow`, `TicketListResult`, `CommentRow`, `AttachmentRow`, `AuthUser`). Types are `z.infer<typeof schema>`; services validate in `transformResponse` via `.parse()`.

### New / updated type files

**`src/types/ticket.ts`** — extend existing UI helpers with API schemas:

```ts
// Shared enums (match backend exactly)
export const apiTicketStatusSchema = z.enum([
  'OPEN',
  'IN_PROGRESS',
  'RESOLVED',
  'CLOSED',
  'CANCELLED',
]);
export const apiTicketPrioritySchema = z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']);

// Response shapes (from Swagger TicketRow / TicketListResult)
export const attachmentRowSchema = z.object({
  id: z.string().uuid(),
  ticketId: z.string().uuid(),
  commentId: z.string().uuid().nullable(),
  filename: z.string(),
  mimeType: z.string(),
  sizeBytes: z.number().int().nonneg(),
  uploadedBy: z.string().uuid(),
  createdAt: z.string().datetime(),
  url: z.string().url(),
});

export const ticketRowSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  description: z.string(),
  type: z.string().nullable(),
  subType: z.string().nullable(),
  priority: apiTicketPrioritySchema,
  status: apiTicketStatusSchema,
  assignedTo: z.string().uuid(),
  createdBy: z.string().uuid(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  attachments: z.array(attachmentRowSchema),
});

export const ticketListResultSchema = z.object({
  tickets: z.array(ticketRowSchema),
  total: z.number().int().nonneg(),
  page: z.number().int().positive(),
  limit: z.number().int().positive(),
});

// Request payloads (forms + mutations)
export const createTicketSchema = z.object({
  title: z.string().trim().min(1).max(500),
  description: z.string().trim().min(1),
  priority: apiTicketPrioritySchema.default('MEDIUM'),
  type: z.string().trim().max(100).optional(),
  subType: z.string().trim().max(100).optional(),
});

export const statusTransitionSchema = z.object({
  status: apiTicketStatusSchema,
});

export const assignTicketSchema = z.object({
  assignedTo: z.string().uuid(),
});

export type TicketRow = z.infer<typeof ticketRowSchema>;
export type TicketListResult = z.infer<typeof ticketListResultSchema>;
```

**`src/types/comment.ts`** — new:

```ts
export const commentRowSchema = z.object({
  id: z.string().uuid(),
  ticketId: z.string().uuid(),
  message: z.string(),
  createdBy: z.string().uuid(),
  createdByName: z.string(),
  createdAt: z.string().datetime(),
  attachments: z.array(attachmentRowSchema), // import from ticket types
});

export const createCommentSchema = z.object({
  message: z.string().trim().min(1, 'Message is required'),
});

export type CommentRow = z.infer<typeof commentRowSchema>;
```

**`src/types/auth.ts`** — add response schema (request `loginSchema` already exists):

```ts
export const authUserSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email(),
  role: z.enum(['ADMIN', 'AGENT']),
  status: z.enum(['ACTIVE', 'BLOCKED']),
});

export const loginResponseSchema = z.object({
  token: z.string(),
  user: authUserSchema,
});
```

### Where schemas are applied

| Layer              | Usage                                                                                                                                                    |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ticket-api.ts`    | `transformResponse: (r) => ticketRowSchema.parse(unwrap(r))` on `getTicketById`; `ticketListResultSchema.parse` on `getTickets`; mutation responses same |
| `comment-api.ts`   | `z.array(commentRowSchema).parse` on `getComments`; `commentRowSchema.parse` on `createComment`                                                          |
| `auth-api.ts`      | `authUserSchema.parse` on `getMe`; `loginResponseSchema.parse` in existing peel logic                                                                    |
| `CreateTicketForm` | Import `createTicketSchema` + `apiTicketPrioritySchema` — remove inline `z.enum(['low',…])`                                                              |
| UI display mappers | `ticket-mappers.ts` maps `TicketRow` → UI display props (`status` label, `type` as category) — schemas stay API-faithful                                 |

---

## Rendering Strategy

**Mixed — Client Component + RTK Query (`tmsFetch`)**

- All interactive ticket surfaces already use `'use client'` with `useState` (search, filters, nav).
- Post-login reads/mutations need cache, invalidation, and loading/error states → RTK Query hooks.
- Route shells ([`page.tsx`](src/app/tickets/page.tsx), [`[id]/page.tsx`](src/app/tickets/[id]/page.tsx)) stay thin Server Components passing serializable props (`statusFilter`, `ticketId` string).
- Auth guard remains in [`tickets/layout.tsx`](src/app/tickets/layout.tsx) via `AuthWrapper` (not root layout).

---

## Affected Files

| File                                                                                                                                                       | Purpose                                                                                                                       |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| [`src/constants/api-endpoints.ts`](src/constants/api-endpoints.ts)                                                                                         | No changes — source of truth (review only)                                                                                    |
| `src/lib/ticket-mappers.ts`                                                                                                                                | **new** — API ↔ UI enum/id/field mapping                                                                                      |
| [`src/types/ticket.ts`](src/types/ticket.ts)                                                                                                               | **Update** — add Zod schemas (`ticketRowSchema`, `ticketListResultSchema`, `createTicketSchema`, etc.) + keep UI slug helpers |
| `src/types/comment.ts`                                                                                                                                     | **new** — `commentRowSchema`, `createCommentSchema`                                                                           |
| [`src/types/auth.ts`](src/types/auth.ts)                                                                                                                   | **Update** — add `authUserSchema`, `loginResponseSchema`; replace bare `interface` with `z.infer` where applicable            |
| [`src/services/ticket-api.ts`](src/services/ticket-api.ts)                                                                                                 | Import types from `src/types/`; validate via Zod in `transformResponse`; add STATUS/ASSIGN; fix `files`; remove dead DELETE   |
| [`src/services/comment-api.ts`](src/services/comment-api.ts)                                                                                               | Import `commentRowSchema`; validate responses; fix `message` field; remove dead DELETE                                        |
| [`src/services/auth-api.ts`](src/services/auth-api.ts)                                                                                                     | Validate `getMe` / `login` responses with Zod schemas                                                                         |
| `src/services/attachment-api.ts`                                                                                                                           | **new** — `downloadAttachment` query, `deleteAttachment` mutation                                                             |
| [`src/services/baseApi.ts`](src/services/baseApi.ts)                                                                                                       | Add `Attachment` tag type                                                                                                     |
| [`src/lib/store/index.ts`](src/lib/store/index.ts)                                                                                                         | Side-effect import for `attachment-api`                                                                                       |
| [`src/components/TicketsPage/index.tsx`](src/components/TicketsPage/index.tsx)                                                                             | Replace mock JSON with `useGetTicketsQuery`; derive stat counts via lightweight status queries                                |
| [`src/components/TicketsPage/dependencies/TicketList/index.tsx`](src/components/TicketsPage/dependencies/TicketList/index.tsx)                             | Merge into TicketsPage or refactor to render `TicketListItem` with API data; remove delete button                             |
| [`src/components/TicketsPage/dependencies/CreateTicketForm/index.tsx`](src/components/TicketsPage/dependencies/CreateTicketForm/index.tsx)                 | Mount on page; fix `files` FormData field                                                                                     |
| [`src/components/TicketDetailPage/index.tsx`](src/components/TicketDetailPage/index.tsx)                                                                   | `useGetTicketByIdQuery` + `useGetTicketsQuery` for prev/next nav                                                              |
| [`src/components/common/TicketDetailCard/index.tsx`](src/components/common/TicketDetailCard/index.tsx)                                                     | Pass `ticketId` to CommentSection                                                                                             |
| [`src/components/common/TicketDetailCard/dependencies/TicketDetail/index.tsx`](src/components/common/TicketDetailCard/dependencies/TicketDetail/index.tsx) | Wire status transition + assign mutations (role-gated)                                                                        |
| [`src/components/common/CommentSection/index.tsx`](src/components/common/CommentSection/index.tsx)                                                         | `useGetCommentsQuery` + `useCreateCommentMutation`                                                                            |
| [`src/components/common/TicketListItem/index.tsx`](src/components/common/TicketListItem/index.tsx)                                                         | Accept `type` instead of `category`; support string UUID `id`                                                                 |
| [`src/app/tickets/[id]/page.tsx`](src/app/tickets/[id]/page.tsx)                                                                                           | Pass `ticketId` as string (no `Number()`)                                                                                     |
| [`src/app/user/me/page.tsx`](src/app/user/me/page.tsx)                                                                                                     | Client leaf using `useGetMeQuery`                                                                                             |

Mock JSON files (`src/data/my-tickets.json`, `src/data/ticket-detail.json`) — **remove all imports**; delete files in a follow-up cleanup once live API is verified.

---

## Steps (dependency order)

### 1. Zod schemas + types (before services or UI)

- Add API-faithful Zod schemas to [`src/types/ticket.ts`](src/types/ticket.ts), new `src/types/comment.ts`, and [`src/types/auth.ts`](src/types/auth.ts) (see section above).
- Export `z.infer` types (`TicketRow`, `CommentRow`, `AuthUser`, etc.) — **remove duplicate interfaces** from `ticket-api.ts` / `comment-api.ts`.
- Add `src/lib/ticket-mappers.ts`:
  - `toApiStatus(uiSlug)` / `fromApiStatus(apiStatus)` — UI slug ↔ `OPEN`/`IN_PROGRESS`/…
  - `ticketRowToListItem(row: TicketRow)` — `type` → category label for `TicketListItem`
  - `ticketRowToDetailItem(row: TicketRow)` — maps `assignedTo`, `status`, etc. for `TicketDetail`

### 2. Extend RTK Query services (all paths from `API_ENDPOINTS`)

- **ticket-api.ts**
  - `getTickets` — `API_ENDPOINTS.TICKETS.LIST`; map UI filter params via mappers; `transformResponse` → `ticketListResultSchema.parse`
  - `getTicketById` — `API_ENDPOINTS.TICKETS.BY_ID(id)`; `transformResponse` → `ticketRowSchema.parse` (this powers detail page)
  - `createTicket` / `updateTicket` — `API_ENDPOINTS.TICKETS.CREATE` / `UPDATE`; append `files` not `attachments`; validate payload with `createTicketSchema`
  - `updateTicketStatus` — `PATCH` `API_ENDPOINTS.TICKETS.STATUS(id)`; body validated by `statusTransitionSchema`
  - `assignTicket` — `POST` `API_ENDPOINTS.TICKETS.ASSIGN(id)`; body validated by `assignTicketSchema`
  - Remove `deleteTicket` (no backend route)
- **comment-api.ts**
  - `getComments` — `API_ENDPOINTS.COMMENTS.LIST(ticketId)`; `transformResponse` → `z.array(commentRowSchema).parse`
  - `createComment` — `API_ENDPOINTS.COMMENTS.CREATE(ticketId)`; FormData `message` + optional `files`; validate with `createCommentSchema`
  - Remove `deleteComment` (no backend route)
- **auth-api.ts** — validate `login` / `getMe` with `loginResponseSchema` / `authUserSchema`
- **attachment-api.ts** (new)
  - `downloadAttachment` — `GET` `API_ENDPOINTS.ATTACHMENTS.DOWNLOAD(ticketId, attachmentId)` (blob handling via `tmsFetch` response type if needed)
  - `deleteAttachment` — `DELETE` `API_ENDPOINTS.ATTACHMENTS.DELETE(ticketId, attachmentId)`
- Register `attachment-api` in store; add `Attachment` to `tagTypes`.

### 3. Tickets list page (full live — replace `my-tickets.json`)

- Rewrite [`TicketsPage`](src/components/TicketsPage/index.tsx):
  - **Delete** `import mockData from '@/data/my-tickets.json'`
  - `useGetTicketsQuery({ status: toApiStatus(statusFilter), search: searchTerm, page, limit })` → validated `TicketListResult`
  - Three parallel `useGetTicketsQuery` calls with `{ status, limit: 1 }` to read `total` for stat cards
  - Map `ticketRowToListItem(ticket)` → `TicketListItem` props
  - Loading skeleton / error alert states
  - Mount `CreateTicketForm` using shared `createTicketSchema` from `src/types/ticket.ts`
- Retire standalone `TicketList` or refactor it to be the list renderer used by `TicketsPage`.

### 4. Ticket detail page — `TICKETS.BY_ID` live (replace mockData)

- [`TicketDetailPage`](src/components/TicketDetailPage/index.tsx):
  - **Delete** `import mockData from '@/data/ticket-detail.json'` and all `mockData.*` references
  - `const { data: ticket, isLoading, isError } = useGetTicketByIdQuery(ticketId)` — single source of truth from `TICKETS.BY_ID`
  - `useGetTicketsQuery({ limit: 100 })` for prev/next + dropdown ticket ID list (map `ticketListResultSchema` result)
  - Derive stat-card `active` status from live `ticket.status` via `fromApiStatus`
  - Loading: skeleton/spinner; error: alert + link back to `/tickets`; empty: "No ticket found"
  - Pass `ticketRowToDetailItem(ticket)` into `TicketDetailCard` + `ticketId` string to `CommentSection`
- [`tickets/[id]/page.tsx`](src/app/tickets/[id]/page.tsx): pass `ticketId` as **string UUID** (remove `Number(id)`)

### 5. Comments (full live)

- [`CommentSection`](src/components/common/CommentSection/index.tsx):
  - Accept `ticketId: string` prop
  - `useGetCommentsQuery(ticketId)` for list; map `message` → display `content`, `createdByName` → `authorName`
  - `useCreateCommentMutation` on send; invalidate comment list tag
  - Loading/error/empty states; disable send while mutating

### 6. Actionables (status + assign)

- [`TicketDetail`](src/components/common/TicketDetailCard/dependencies/TicketDetail/index.tsx):
  - Status row → select/dropdown calling `useUpdateTicketStatusMutation` (agents/admins per backend rules)
  - Assignee row → admin-only assign control calling `useAssignTicketMutation` with `assignedTo` UUID
  - Read user role from `authSlice` or `useGetMeQuery` to gate assign UI

### 7. Profile page

- Add small client component for [`user/me`](src/app/user/me/page.tsx) using `useGetMeQuery` to display name/email/role.

### 8. Validation

- Manual test: login → list → create ticket → open detail → add comment → change status
- Run `npm run lint` and `npm run build` on touched files

---

## Risks / Open Questions

- **Zod parse failures** — if backend drifts from Swagger, `transformResponse` `.parse()` will throw; RTK Query surfaces as query error (preferable to silent UI bugs). Log shape mismatches during dev.
- **Enum / ID mismatch** — biggest integration risk; Zod enforces API shape at boundary; mappers handle UI display separately.
- **CreateTicketForm schema drift** — current inline schema uses lowercase priority + `max(200)` title; must switch to shared `createTicketSchema` (`max(500)`, uppercase enums sent via mapper).
- **Stat card counts** — backend has no `/stats` endpoint; plan uses paginated `total` per status filter (3 extra lightweight queries). Acceptable trade-off vs inaccurate client-side counting.
- **Duration filter** — UI dropdown exists but backend list API has no date-range param; keep as UI-only (no API wire) or hide until backend supports it.
- **Delete mutations** — `deleteTicket` / `deleteComment` have no backend routes; must not appear in live UI.
- **FormData through `tmsFetch`** — file uploads for create ticket and create comment must be verified end-to-end (field name `files`).
- **Assign UI** — needs list of assignable users; backend assign expects UUID. May need a users endpoint or admin-only text UUID input as interim — confirm if user directory API exists.
- **Attachment download** — `tmsFetch` may need blob/binary response support; defer attachment UI unless ticket detail already shows attachment list from API response.
- **Cache invalidation** — status/assign mutations must invalidate `{ type: 'Ticket', id }` + `LIST`; create comment invalidates `LIST-${ticketId}`.
- **Redirect loop** — login page (`/`) stays outside `AuthWrapper`; no change needed.
