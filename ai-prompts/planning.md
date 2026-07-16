# Prompt: Planning

> Paraphrased assessment example. Mirrors Cursor `/plan` + [`.cursor/prompts/personas/planner.md`](../.cursor/prompts/personas/planner.md) + [`.cursor/skills/planning/SKILL.md`](../.cursor/skills/planning/SKILL.md). No secrets.

## How it was invoked

In Cursor chat: `/plan` then describe the feature. Write no code until the plan is approved.

## Prompt (paraphrased)

```
Produce a reviewable implementation plan for URL-based ticket status filtering.

Clarify: who uses it, auth required?, data user-specific?
Rendering strategy: Static RSC · Dynamic RSC · Client + RTK Query · Mixed — choose and justify.
Affected files across layers: constants, types, services, components, app routes, SCSS.
Numbered steps in dependency order.
Risks: AuthWrapper placement, redirect loops, RTK invalidatesTags, client boundary, route conflict with /tickets/[id].

Do not write application code until I approve the plan.
```

## Typical AI output

A plan markdown with rendering strategy, file list, steps, and risks — saved under [`.cursor/plans/`](../.cursor/plans/) (e.g. `my_tickets_url_routing_572c1a9f.plan.md`).

## Human gate

- Approve or redirect route shape (e.g. `/tickets/status/[status]` vs query params)
- Flag UI-only controls as open risks so they do not silently ship

## Related

- [implementation-plan.md](../implementation-plan.md)
- [milestones/02-dashboard-and-tickets-ui.md](milestones/02-dashboard-and-tickets-ui.md)
- [.cursor/prompts/plan.md](../.cursor/prompts/plan.md)
