# Debugging Notes — fe-nextjs

Issues encountered during AI-assisted development and how they were resolved. Cursor workflow: `/maintain` + [`.cursor/skills/debugging/SKILL.md`](.cursor/skills/debugging/SKILL.md).

Companion narrative: [reflection.md](reflection.md). Fixes after review: [review-fixes.md](review-fixes.md).

## Workflow used

1. Reproduce against live backend
2. Classify (contract / RSC-CC / auth / cache / UI-only)
3. Trace: Client → RTK Query → `tmsFetch` → cookie → backend
4. Minimal fix
5. Verify with typecheck / lint / manual smoke

## Issue log

### 1. Enum casing mismatch (API vs UI)

| | |
|--|--|
| **Symptom** | Status/priority filters and badges wrong or validation failures after live API wiring |
| **Cause** | Early UI used lowercase status/priority; Swagger used UPPERCASE enums |
| **Fix** | Zod `apiTicketStatusSchema` / `apiTicketPrioritySchema` + [`src/lib/ticket-mappers.ts`](src/lib/ticket-mappers.ts) |
| **Cursor** | `/maintain` Mode A; later locked in milestone 9 plan |
| **Status** | Fixed |

### 2. UUID vs numeric ticket IDs

| | |
|--|--|
| **Symptom** | Detail route / Zod parse errors; mocked numeric ids |
| **Cause** | Mock JSON used numbers; API uses UUID strings |
| **Fix** | `ticketRowSchema` `id: z.string().uuid()`; App Router `[id]` treated as UUID string |
| **Status** | Fixed |

### 3. Mock → live cutover leftovers

| | |
|--|--|
| **Symptom** | Confusion over whether list/detail still read JSON |
| **Cause** | UI migrated to RTK Query; orphan files left under `src/data/` |
| **Fix** | Prefer live hooks; orphan mocks deferred for cleanup (documented gap) |
| **Status** | Partial — mocks may still exist; not used by primary paths |

### 4. RTK Query cache invalidation after mutations

| | |
|--|--|
| **Symptom** | List/detail stale after create comment / status / create ticket |
| **Cause** | Missing or incomplete `invalidatesTags` |
| **Fix** | Tag `Ticket` / `Comment` with `LIST` + per-id invalidation on mutations |
| **Status** | Fixed (verify when changing services) |

### 5. Over-eager `'use client'` on pages

| | |
|--|--|
| **Symptom** | Entire pages marked client “to be safe” |
| **Cause** | AI defaulting to client for hooks/MUI |
| **Fix** | Human review: RSC `page.tsx` + Client leaf components |
| **Status** | Fixed as convention; watch in `/review` |

### 6. Login path evolution

| | |
|--|--|
| **Symptom** | Early plan suggested pure Server Action login fetch |
| **Cause** | Interceptor plan favored RTK for all client API |
| **Fix** | `useLoginMutation` → `tmsFetch` (skipAuth) → `setAuthCookieAction` |
| **Status** | Fixed |

### 7. Invented / drifted endpoint paths

| | |
|--|--|
| **Symptom** | 404s when Swagger not in context |
| **Cause** | AI guessed paths from UI naming |
| **Fix** | Milestone 8: rebuild `API_ENDPOINTS` from Swagger |
| **Status** | Fixed |

## Open / deferred (not bugs, product gaps)

- Header search not wired
- Duration filter UI-only
- Missing `error.tsx` on some segments

## Related docs

- [code-review-notes.md](code-review-notes.md)
- [review-fixes.md](review-fixes.md)
- [ai-prompts/debugging.md](ai-prompts/debugging.md)
