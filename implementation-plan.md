# Implementation Plan — fe-nextjs

Ordered milestones used to build the frontend. Full plan files live in [`.cursor/plans/`](.cursor/plans/); this index is the assessment-facing summary.

Primary AI tool: **Cursor** (`/plan` → `/design` → `/build` → `/review` → `/release` → `/maintain`). See [tool-workflow.md](tool-workflow.md) and [.cursor/README.md](.cursor/README.md).

## Milestone index

| Order | Milestone | Cursor phase(s) | Plan file | Outcome |
|-------|-----------|-----------------|-----------|---------|
| 1 | Global HTTP interceptor + feature APIs | `/design`, `/build` | [`tmsfetch_global_interceptor_b48c708c.plan.md`](.cursor/plans/tmsfetch_global_interceptor_b48c708c.plan.md) | `tmsFetch` + `baseApi` + auth/ticket/comment services |
| 2 | Login + route guard | `/plan`, `/build` | [`login_page_+_route_guard_f355fa26.plan.md`](.cursor/plans/login_page_+_route_guard_f355fa26.plan.md) | Login UI, httpOnly cookie, `AuthWrapper` |
| 3 | Dashboard shell | `/build` | [`dashboardwrapper_layout_c7e3d94d.plan.md`](.cursor/plans/dashboardwrapper_layout_c7e3d94d.plan.md) | Sidebar + Header + layout wiring |
| 4 | Tickets list UI | `/build` | [`my_tickets_list_ui_a6752af2.plan.md`](.cursor/plans/my_tickets_list_ui_a6752af2.plan.md) | Stat cards, list rows, common components |
| 5 | URL status filters | `/plan`, `/build` | [`my_tickets_url_routing_572c1a9f.plan.md`](.cursor/plans/my_tickets_url_routing_572c1a9f.plan.md) | `/tickets/status/[status]` |
| 6 | Ticket detail UI | `/build` | [`ticket_detail_page_ui_e0629c33.plan.md`](.cursor/plans/ticket_detail_page_ui_e0629c33.plan.md) | Detail card + comments (mock → later live) |
| 7 | Role-based sidebar | `/build` | [`role-based_sidebar_nav_66b03f20.plan.md`](.cursor/plans/role-based_sidebar_nav_66b03f20.plan.md) | JWT role → nav JSON + `/user/me` |
| 8 | API endpoint catalog | `/plan`, `/build` | [`update_api_endpoints_d6611a0d.plan.md`](.cursor/plans/update_api_endpoints_d6611a0d.plan.md) | Full `API_ENDPOINTS` from Swagger |
| 9 | Live API integration | `/build`, `/review` | [`api_endpoints_ui_integration_a1e8677a.plan.md`](.cursor/plans/api_endpoints_ui_integration_a1e8677a.plan.md) | Zod + mappers; replace mocks |
| 10 | Create ticket fields | `/build` | [`create_ticket_form_fields_2c0b62c8.plan.md`](.cursor/plans/create_ticket_form_fields_2c0b62c8.plan.md) | Type/sub-type + upload UX |

## Dependency order (layers)

Typical build order per feature (from [`.cursor/skills/implementation/SKILL.md`](.cursor/skills/implementation/SKILL.md)):

1. `API_ENDPOINTS` constants
2. Zod types / schemas
3. Feature `*-api.ts` via `injectEndpoints` + store side-effect import
4. Mappers if API/UI shapes differ
5. Client components (forms, lists)
6. Feature `layout.tsx` / route guard if needed
7. App Router `page.tsx` (prefer RSC shell)

## Risks tracked during planning

- CORS — mitigated by server-to-server `tmsFetch`
- httpOnly cookie security — token never on client
- AuthWrapper placement — per-feature layout, not root (avoids login redirect loop)
- Enum / UUID contract drift — addressed with Zod + `ticket-mappers.ts` in milestone 9
- UI-only controls — header search and duration filter deferred (see [acceptance-criteria.md](acceptance-criteria.md))

## Related docs

- [design-notes.md](design-notes.md)
- [ai-prompts/milestones/](ai-prompts/milestones/) — curated session prompts per milestone group
- [requirements-analysis.md](requirements-analysis.md)
