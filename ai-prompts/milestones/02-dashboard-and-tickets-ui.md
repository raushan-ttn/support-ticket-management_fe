# Dashboard and Tickets UI

> Paraphrased / reconstructed from plan overviews. Not a verbatim chat transcript. No secrets.

## Context given to AI

- `/plan` → `/build` with Implementer persona
- Existing `AuthWrapper` + tickets layout
- Design screenshots / Figma references for dashboard chrome and list layout
- Constraints: RSC shell where possible; Client only for `usePathname`, search state, interactive list

## Prompt (paraphrased)

Create a `DashboardWrapper` shell (Sidebar + Header + scrollable main) and wire it into `src/app/tickets/layout.tsx` so all tickets pages share the chrome from the design.

Update the `/tickets` content area to match the list UI — stat cards, search bar, ticket rows — reusing the shell. Extract reusable pieces into `common/` (`StatCard`, `TicketListItem`).

Add URL-based status filtering (`/tickets`, `/tickets/status/[status]` for open / in-progress / closed) with shared ticket status types, initially backed by mock JSON.

## AI output

Plans produced and implemented:

- [`.cursor/plans/dashboardwrapper_layout_c7e3d94d.plan.md`](../../.cursor/plans/dashboardwrapper_layout_c7e3d94d.plan.md)
- [`.cursor/plans/my_tickets_list_ui_a6752af2.plan.md`](../../.cursor/plans/my_tickets_list_ui_a6752af2.plan.md)
- [`.cursor/plans/my_tickets_url_routing_572c1a9f.plan.md`](../../.cursor/plans/my_tickets_url_routing_572c1a9f.plan.md)

Key artifacts: `DashboardWrapper`, `TicketsPage`, status dynamic route, `src/types/ticket.ts` status helpers, mock data under `src/data/` (later replaced by live API).

## Human adjustments

- Status routing settled on `/tickets/status/[status]` to avoid conflicting with `/tickets/[id]`.
- Header search UI shipped; wiring to the live list query deferred (still a known gap).
- Mock JSON remained until the API integration milestone.

## Related

- [ai-prompts/README.md](../README.md) — full prompt index
- [implementation-plan.md](../../implementation-plan.md) — milestone order
- [ui-flow.md](../../ui-flow.md) — routes and user journeys
