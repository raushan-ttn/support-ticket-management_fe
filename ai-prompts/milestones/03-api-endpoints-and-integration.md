# API Endpoints and Integration

> Paraphrased / reconstructed from plan overviews. Not a verbatim chat transcript. No secrets.

## Context given to AI

- Backend Swagger / route structure as source of truth for paths
- Existing `API_ENDPOINTS`, `tmsFetch`, and feature services
- UI still consuming mock JSON on list/detail/comments
- `/plan` then `/build` (+ `/review` for integration validation)

## Prompt (paraphrased)

Update `src/constants/api-endpoints.ts` to match the full backend Swagger catalog (tickets CRUD, status, assign, comments, attachments).

Then wire the complete `API_ENDPOINTS` catalog through RTK Query into all ticket-related UI: replace mock JSON with live data, validate responses with Zod schemas mirroring Swagger, and fix contract mismatches — UUID string IDs, UPPERCASE API enums vs UI slugs, field name differences (`message`, `files`, etc.).

## AI output

Plans produced and implemented:

- [`.cursor/plans/update_api_endpoints_d6611a0d.plan.md`](../../.cursor/plans/update_api_endpoints_d6611a0d.plan.md)
- [`.cursor/plans/api_endpoints_ui_integration_a1e8677a.plan.md`](../../.cursor/plans/api_endpoints_ui_integration_a1e8677a.plan.md)

Key artifacts: expanded `API_ENDPOINTS`, Zod schemas in `src/types/`, `ticket-mappers.ts`, live list/detail/comments/create/profile, status + assign mutations, `attachment-api` registration.

## Human adjustments

- Enum casing and UUID migration required explicit mappers (`toApiStatus` / `fromApiStatus`) rather than using UI slugs in requests.
- Create-ticket inline Zod (lowercase priority, short title max) replaced with shared `createTicketSchema`.
- Assign UI may use an interim UUID input if no user-directory endpoint is available.
- Orphan mock JSON files may remain on disk after imports were removed — cleanup optional.

## Related

- [ai-prompts/README.md](../README.md) — full prompt index
- [implementation-plan.md](../../implementation-plan.md) — milestone order
- [api-contract.md](../../api-contract.md) — endpoint + schema reference
- [debugging-notes.md](../../debugging-notes.md) — enum/UUID fixes
