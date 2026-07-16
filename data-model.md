# Data Model — fe-nextjs

Frontend domain model. This repo has **no local database**; persistence lives on the external backend API. There is no `database/` folder by design — see [api-contract.md](api-contract.md).

Source of truth for shapes: Zod schemas in [`src/types/`](src/types/).

## Entities

### AuthUser

From `src/types/auth.ts`:

| Field | Type | Notes |
|-------|------|-------|
| `id` | UUID string | |
| `name` | string | |
| `email` | email string | |
| `role` | `ADMIN` \| `AGENT` | Drives sidebar nav |
| `status` | `ACTIVE` \| `BLOCKED` | |

Login response also includes `token` (stored only in httpOnly cookie — not Redux).

### TicketRow

From `src/types/ticket.ts`:

| Field | Type | Notes |
|-------|------|-------|
| `id` | UUID string | Route param for detail |
| `title` | string | |
| `description` | string | |
| `type` / `subType` | string \| null | Validated pairs via `ticket-categories` |
| `priority` | API enum | `LOW`…`URGENT` |
| `status` | API enum | `OPEN`…`CANCELLED` |
| `assignedTo` / `createdBy` | UUID string | |
| `createdAt` / `updatedAt` | ISO string | |
| `attachments` | `AttachmentRow[]` | |

List wrapper: `{ tickets, total, page, limit }`.

### CommentRow

From `src/types/comment.ts`:

| Field | Type |
|-------|------|
| `id` | UUID string |
| `ticketId` | UUID string |
| `message` | string |
| `createdBy` | UUID string |
| `createdByName` | string |
| `createdAt` | ISO string |
| `attachments` | `AttachmentRow[]` |

### AttachmentRow

| Field | Type |
|-------|------|
| `id` | UUID string |
| `ticketId` | UUID string |
| `commentId` | UUID string \| null |
| `filename` | string |
| `mimeType` | string |
| `sizeBytes` | non-negative int |
| `uploadedBy` | UUID string |
| `createdAt` | ISO string |
| `url` | string |

## API vs UI status mapping

| UI key / slug | API status (examples) |
|---------------|------------------------|
| `open` / `open` | `OPEN` (and related open-ish states as mapped) |
| `inProgress` / `in-progress` | `IN_PROGRESS` |
| `closed` / `closed` | `CLOSED` (display bucket; API also has `RESOLVED`, `CANCELLED`) |

Mapping helpers: [`src/lib/ticket-mappers.ts`](src/lib/ticket-mappers.ts), constants in `src/types/ticket.ts` (`TICKET_STATUS`, `TICKET_STATUS_SLUG`).

## Client-only UI state (not server model)

| Store | Contents |
|-------|----------|
| Redux `authSlice` | User object only (no token) |
| RTK Query cache | Tickets, comments — server state source of truth |

## Orphan / legacy mock data

`src/data/my-tickets.json` and `src/data/ticket-detail.json` may remain after live-API migration; live UI should not depend on them. `src/data/sidebar-nav.json` is still used for role-based nav.

## Related docs

- [api-contract.md](api-contract.md)
- [design-notes.md](design-notes.md)
- [ui-flow.md](ui-flow.md)
