# API Contract — fe-nextjs

Frontend contract against the external backend API. Source of path constants: [`src/constants/api-endpoints.ts`](src/constants/api-endpoints.ts). Zod shapes: [`src/types/`](src/types/). Services: [`src/services/`](src/services/).

Base path: `/api/v1`. Base URL: `NEXT_PUBLIC_API_BASE_URL`.

All client calls: RTK Query → `tmsFetch` → backend with Bearer from httpOnly cookie (except login: `skipAuth`).

> Backend Swagger is the authoritative server contract. This document reflects what the frontend implements.

## Endpoints

### Auth

| Method | Path | Service hook | Auth | Notes |
|--------|------|--------------|------|-------|
| POST | `/api/v1/auth/login` | `useLoginMutation` | skipAuth | Body: email, password. Response: `{ token, user }` → cookie + Redux user |
| GET | `/api/v1/auth/me` | `useGetMeQuery` | Bearer | Current user |

### Tickets

| Method | Path | Service hook | Auth | Notes |
|--------|------|--------------|------|-------|
| GET | `/api/v1/tickets` | `useGetTicketsQuery` | Bearer | List + pagination fields |
| POST | `/api/v1/tickets` | `useCreateTicketMutation` | Bearer | Create; may include files (FormData) |
| GET | `/api/v1/tickets/:id` | `useGetTicketByIdQuery` | Bearer | UUID id |
| PATCH | `/api/v1/tickets/:id` | update mutation (if used) | Bearer | Partial update |
| PATCH | `/api/v1/tickets/:id/status` | status mutation | Bearer | Body: `{ status }` UPPERCASE enum |
| PATCH | `/api/v1/tickets/:id/assign` | assign mutation | Bearer | Body: `{ assignedTo }` UUID; role-gated |

### Comments

| Method | Path | Service hook | Auth | Notes |
|--------|------|--------------|------|-------|
| GET | `/api/v1/tickets/:ticketId/comments` | `useGetCommentsQuery` | Bearer | List |
| POST | `/api/v1/tickets/:ticketId/comments` | `useCreateCommentMutation` | Bearer | Body: `{ message }` |
| GET | `/api/v1/tickets/:ticketId/comments/:commentId` | single-comment query (if used) | Bearer | |

### Attachments

| Method | Path | Service | Auth | Notes |
|--------|------|---------|------|-------|
| GET | `/api/v1/tickets/:ticketId/attachments/:attachmentId/download` | `attachment-api` | Bearer | Download |
| DELETE | `/api/v1/tickets/:ticketId/attachments/:attachmentId` | `attachment-api` | Bearer | Delete |

## Response / request shapes (frontend)

| Schema | File | Purpose |
|--------|------|---------|
| `loginSchema` / `loginResponseSchema` / `authUserSchema` | `src/types/auth.ts` | Login + me |
| `ticketRowSchema` / `ticketListResultSchema` | `src/types/ticket.ts` | Ticket row + list |
| `createTicketSchema` / `statusTransitionSchema` / `assignTicketSchema` | `src/types/ticket.ts` | Mutations |
| `attachmentRowSchema` | `src/types/ticket.ts` | Attachments |
| `commentRowSchema` / `createCommentSchema` | `src/types/comment.ts` | Comments |

### API enums (Swagger / Zod)

- Status: `OPEN` \| `IN_PROGRESS` \| `RESOLVED` \| `CLOSED` \| `CANCELLED`
- Priority: `LOW` \| `MEDIUM` \| `HIGH` \| `URGENT`
- User role: `ADMIN` \| `AGENT`
- User status: `ACTIVE` \| `BLOCKED`

### UI mapping

UI status slugs (`open`, `in-progress`, `closed`) and display shapes are mapped in [`src/lib/ticket-mappers.ts`](src/lib/ticket-mappers.ts). See [data-model.md](data-model.md).

## Cache tags (RTK Query)

| Tag | Used for |
|-----|----------|
| `Ticket` | Per-ticket + `LIST` invalidation on create/update/delete |
| `Comment` | Per-ticket comments list invalidation on create |

## Related docs

- [data-model.md](data-model.md)
- [design-notes.md](design-notes.md)
- [acceptance-criteria.md](acceptance-criteria.md)
