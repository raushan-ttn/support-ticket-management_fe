---
name: Create Ticket Form Fields
overview: Add required cascading Type/Sub-Type selects and improve screenshot upload UX on the create ticket form. Types/API layer already support these fields; work is mainly constants, schema tightening, and CreateTicketForm UI.
todos:
  - id: ticket-categories-const
    content: Add src/constants/ticket-categories.ts with type→subTypes map and validation helpers
    status: completed
  - id: schema-required
    content: Update createTicketSchema in src/types/ticket.ts — required type/subType + pair refine
    status: completed
  - id: form-type-subtype
    content: Add cascading Type/Sub-Type MUI Selects to CreateTicketForm with watch/reset logic
    status: completed
  - id: form-upload-ux
    content: Improve screenshot upload UX (label, file list/preview, reset) in CreateTicketForm
    status: completed
  - id: form-errors
    content: Add mutation error display and verify submit flow with/without files
    status: completed
  - id: validate
    content: Manual smoke test + lint/typecheck on touched files
    status: completed
isProject: false
---

# Add Type, Sub-Type, and Screenshot Upload to Create Ticket Form

## Current State

Much of the plumbing already exists:

| Layer                                                                                    | Status                                                                                    |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [`src/types/ticket.ts`](src/types/ticket.ts)                                             | `createTicketSchema` includes optional `type` / `subType`; `ticketRowSchema` returns them |
| [`src/services/ticket-api.ts`](src/services/ticket-api.ts)                               | `createTicket` sends JSON or `FormData` with `files` field (backend contract)             |
| [`CreateTicketForm`](src/components/TicketsPage/dependencies/CreateTicketForm/index.tsx) | Has basic file input; **missing** type/subType UI                                         |

```mermaid
flowchart LR
  Form[CreateTicketForm] -->|useCreateTicketMutation| ticketApi
  ticketApi -->|JSON or FormData| tmsFetch
  tmsFetch -->|POST /api/v1/tickets| backend[Backend API]
```

**Gap:** UI fields for type/subType; schema still treats them as optional; file upload is functional but minimal (no preview, no submit errors).

---

## 1. Ticket category constants (new file)

Create [`src/constants/ticket-categories.ts`](src/constants/ticket-categories.ts) with a fixed type → subTypes map aligned to existing mock/design data:

| Type              | Sub-types                        |
| ----------------- | -------------------------------- |
| IT Support        | Network / VPN, Email / Outlook   |
| HR                | Leave Balance, Employment Letter |
| Payroll           | Salary Credit                    |
| Admin             | Access Card                      |
| Finance           | Travel Reimbursement             |
| Office Facilities | HVAC / AC, Parking               |
| PF                | PF Information                   |

Export:

- `TICKET_TYPES` — `as const` array of type keys
- `TICKET_SUB_TYPES` — `Record<TicketType, readonly string[]>`
- `getSubTypesForType(type: string): readonly string[]` — helper for cascading select
- `isValidTypeSubTypePair(type: string, subType: string): boolean` — for Zod `.refine()`

---

## 2. Tighten Zod schema

Update [`src/types/ticket.ts`](src/types/ticket.ts) `createTicketSchema`:

```ts
type: z.string().trim().min(1, 'Type is required').max(100),
subType: z.string().trim().min(1, 'Sub-type is required').max(100),
```

Add `.refine()` using `isValidTypeSubTypePair` so an invalid sub-type for the chosen type fails validation at form submit and in `ticket-api` `createTicket` parse.

No changes needed to [`ticket-api.ts`](src/services/ticket-api.ts) — it already spreads parsed payload into JSON/FormData.

---

## 3. CreateTicketForm UI

Update [`src/components/TicketsPage/dependencies/CreateTicketForm/index.tsx`](src/components/TicketsPage/dependencies/CreateTicketForm/index.tsx):

**Type / Sub-Type (cascading MUI Selects)**

- Add `Controller` fields for `type` and `subType` (same pattern as `priority`)
- `subType` select disabled until `type` is chosen
- On `type` change: reset `subType` via `setValue('subType', '')`
- Use `watch('type')` to derive sub-type options from `getSubTypesForType`
- Place fields after Description, before Priority

**Screenshot upload (enhance existing file input)**

- Relabel: "Screenshot / image (optional — JPEG or PNG)"
- Keep `accept="image/jpeg,image/png"` and `multiple`
- Show selected file names (and optional thumbnail previews via `URL.createObjectURL`)
- Clear previews on unmount / reset with `URL.revokeObjectURL`
- Optional client guard: reject non-image MIME types before submit

**Form defaults & submit**

```ts
defaultValues: {
  title: '',
  description: '',
  type: '',
  subType: '',
  priority: 'MEDIUM',
}
```

- Wrap submit in try/catch; surface RTK mutation errors via MUI `Alert` or `FormHelperText`
- On success: existing `reset()` + clear files + bump `fileInputKey`

---

## 4. Files touched (summary)

| File                                                                 | Change                                       |
| -------------------------------------------------------------------- | -------------------------------------------- |
| `src/constants/ticket-categories.ts`                                 | **New** — type/subType catalog               |
| `src/types/ticket.ts`                                                | Require type/subType + pair refine           |
| `src/components/TicketsPage/dependencies/CreateTicketForm/index.tsx` | Cascading selects, upload UX, error handling |

**No changes:** `ticket-api.ts`, `api-endpoints.ts`, `tms-fetch.ts`, `TicketsPage/index.tsx` (form already mounted).

---

## 5. Validation

Manual smoke test:

1. Open `/tickets` → New Ticket
2. Submit empty → Zod errors on title, description, type, subType
3. Pick type → sub-type options update; change type → sub-type resets
4. Create ticket without image → succeeds; detail page shows type/subType
5. Create ticket with JPEG/PNG screenshot → `FormData` POST with `files`; attachments appear on ticket detail (`ticketRowSchema.attachments`)

Run `npm run lint` and `npx tsc --noEmit` on touched files.

---

## Risks

- **Category list drift:** Fixed frontend list must match what backend expects/assigns. If backend rejects unknown types, align `ticket-categories.ts` with Swagger seed data.
- **File size limits:** Backend max upload size unknown from this repo — add a reasonable client cap (e.g. 5 MB) only if you confirm the backend limit; otherwise defer.
- **FormData + required fields:** `createTicket` already appends all schema fields when files are present — no multipart bug expected.
