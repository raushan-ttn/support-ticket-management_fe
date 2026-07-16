# Ticket Detail, Comments, and Create Form

> Paraphrased / reconstructed from plan overviews. Not a verbatim chat transcript. No secrets.

## Context given to AI

- Existing `DashboardWrapper` shell
- Design for detail page (stats, detail card, comments column)
- Later: live API already available via `ticket-api` / `comment-api`
- `/build` with form mode for create-ticket field work

## Prompt (paraphrased)

Build the ticket detail content section: stats cards, shared `TicketDetailCard` and `CommentSection`, and a `TicketDetail` micro-component. Fit into the existing dashboard shell. Start with static mock JSON if needed, then connect to live queries/mutations.

Add required cascading Type / Sub-Type selects and improve screenshot upload UX on the create ticket form. Types and API already support these fields — focus on constants, schema tightening, and form UI.

## AI output

Plans produced and implemented:

- [`.cursor/plans/ticket_detail_page_ui_e0629c33.plan.md`](../../.cursor/plans/ticket_detail_page_ui_e0629c33.plan.md)
- [`.cursor/plans/create_ticket_form_fields_2c0b62c8.plan.md`](../../.cursor/plans/create_ticket_form_fields_2c0b62c8.plan.md)

(Live wiring of detail/comments/create also covered under the API integration plan.)

Key artifacts: `TicketDetailPage`, `CommentSection`, `CreateTicketForm` with `ticket-categories.ts`, FormData upload path for screenshots.

## Human adjustments

- Detail page moved from mock JSON to `useGetTicketByIdQuery` with string UUID params (no `Number(id)`).
- Comments switched from local optimistic mock seed to `useGetCommentsQuery` + `useCreateCommentMutation`.
- Type/sub-type pair validated with Zod `refine`; sub-type resets when type changes.

## Related

- [ai-prompts/README.md](../README.md) — full prompt index
- [implementation-plan.md](../../implementation-plan.md) — milestone order
- [api-contract.md](../../api-contract.md) — comment + attachment endpoints
- [data-model.md](../../data-model.md) — `CommentRow` + `AttachmentRow` shapes
