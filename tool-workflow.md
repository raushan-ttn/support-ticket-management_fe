# Tool Workflow — Cursor on fe-nextjs

How **Cursor** was used to plan, build, review, and maintain this Next.js frontend.

Living Cursor configuration: [`.cursor/README.md`](.cursor/README.md). Assessment doc index: [README.md](README.md).

## Tool and setup

| Item | Detail |
|------|--------|
| Primary tool | Cursor (Agent / Plan / chat with project rules) |
| Project config | `.cursor/rules/`, `.cursor/prompts/`, `.cursor/skills/`, `.cursor/plans/` |
| Stack context | Always-applied `core-architecture.mdc`; glob-attached `code-plan.mdc` and `performance-security.mdc` |

### Assessment docs vs `.cursor/` living config

| Layer | Role |
|-------|------|
| Root `*.md` assessment files | Submission narrative (requirements, acceptance, reflection, etc.) |
| [`ai-prompts/`](ai-prompts/) | Curated prompt reconstructions (SDLC + milestones) |
| [`.cursor/`](.cursor/) | What Cursor actually loads day-to-day — **source of truth for agent behavior** |

### `.cursor/` layout

```
.cursor/
  rules/       # 3 consolidated .mdc rules (auto-applied)
  prompts/     # /plan /design /build /review /release /maintain + personas/
  skills/      # Checklists loaded by prompts
  plans/       # Feature plans produced during development
  README.md    # How rules + prompts + skills wire together
```

## SDLC workflow (as configured)

From [`.cursor/README.md`](.cursor/README.md):

```
1 Plan ─► 2 Design ─► 3 Build ─► 4 Review/Test ─► 5 Release ─► 6 Maintain
 /plan     /design    /build      /review        /release     /maintain
```

| Phase | Prompt | Persona | Skill(s) | Used on this app for |
|-------|--------|---------|----------|----------------------|
| Plan | `/plan` | Planner | planning | Feature plans before code (rendering strategy, files, risks) |
| Design | `/design` | Architect | performance, documentation | `tmsFetch` architecture; ADRs folded into plans |
| Build | `/build` | Implementer | implementation | Most feature delivery |
| Review | `/review` | Reviewer | code-review, testing | Post-integration convention/security checks |
| Release | `/release` | — | release | Pre-ship typecheck / lint / build / auth smoke |
| Maintain | `/maintain` | Debugger | debugging, performance | Enum/UUID contract fixes, cache issues |

## Context strategy

1. **Rules auto-attach** — `core-architecture` always in context; other rules by file glob when editing forms, services, app routes.
2. **Prompts `@`-include personas + skills** — e.g. `/build` loads Implementer + implementation checklist (types → service → RSC/CC → page).
3. **Feature plans in `.cursor/plans/`** — approved plans become the source of truth for a milestone; implementation follows the plan file. Index: [implementation-plan.md](implementation-plan.md).
4. **Code as context** — `@`-mention services, types, and components rather than pasting secrets or full env files.

## Per-milestone AI usage

| Order | Milestone | Prompt(s) | Plan file | Outcome |
|-------|-----------|-----------|-----------|---------|
| 1 | Global HTTP interceptor + feature APIs | `/design`, `/build` | `tmsfetch_global_interceptor_b48c708c` | `tmsFetch` + `baseApi` + auth/ticket/comment services |
| 2 | Login + route guard | `/plan`, `/build` | `login_page_+_route_guard_f355fa26` | Login UI, httpOnly cookie, `AuthWrapper` |
| 3 | Dashboard shell | `/build` | `dashboardwrapper_layout_c7e3d94d` | Sidebar + Header + layout wiring |
| 4 | Tickets list UI | `/build` | `my_tickets_list_ui_a6752af2` | Stat cards, list rows, common components |
| 5 | URL status filters | `/plan`, `/build` | `my_tickets_url_routing_572c1a9f` | `/tickets/status/[status]` |
| 6 | Ticket detail UI | `/build` | `ticket_detail_page_ui_e0629c33` | Detail card + comments (mock → later live) |
| 7 | Role-based sidebar | `/build` | `role-based_sidebar_nav_66b03f20` | JWT role → nav JSON + `/user/me` |
| 8 | API endpoint catalog | `/plan`, `/build` | `update_api_endpoints_d6611a0d` | Full `API_ENDPOINTS` from Swagger |
| 9 | Live API integration | `/build`, `/review` | `api_endpoints_ui_integration_a1e8677a` | Zod + mappers; replace mocks |
| 10 | Create ticket fields | `/build` | `create_ticket_form_fields_2c0b62c8` | Type/sub-type + upload UX |

Curated session prompts: [`ai-prompts/`](ai-prompts/) (SDLC files + [`ai-prompts/milestones/`](ai-prompts/milestones/)).

## What AI did vs human

| Activity | AI contribution | Human role |
|----------|-----------------|------------|
| Planning | Drafted rendering strategy, file lists, risk flags | Approved / redirected plans; chose route shapes |
| Codegen | Scaffolded components, services, Zod schemas, SCSS | Reviewed diffs; enforced minimal scope |
| API contract | Mapped Swagger → endpoints and schemas | Corrected enum casing, UUID vs number, field names |
| Debugging | Proposed mappers and cache invalidation fixes | Reproduced against live backend; accepted smallest fix |
| Review | Checklist findings from `/review` + rules | Triaged severity; deferred non-blockers (header search, orphan mocks) |

## Guardrails

- **Never** paste JWT tokens, passwords, or `.env` values into chat or into `ai-prompts/`.
- Auth token remains httpOnly — AI instructed via rules never to store tokens in Redux or `localStorage`.
- Prefer linking to plan files and code paths over duplicating large code blocks in assessment docs.
- `ai-prompts/` entries are paraphrased reconstructions from plan overviews — review before external submission.

## Pointers

| Doc | Role |
|-----|------|
| [`.cursor/README.md`](.cursor/README.md) | Living Cursor config |
| [design-notes.md](design-notes.md) | Architecture ADRs |
| [requirements-analysis.md](requirements-analysis.md) / [acceptance-criteria.md](acceptance-criteria.md) | Spec + checklist |
| [debugging-notes.md](debugging-notes.md) / [review-fixes.md](review-fixes.md) | Issues and remediations |
| [reflection.md](reflection.md) | Lessons learned |
| [final-ai-usage-summary.md](final-ai-usage-summary.md) | Structured usage metrics |
| [tool-specific/cursor-workflow/](tool-specific/cursor-workflow/) | Short pointers into the docs above |
