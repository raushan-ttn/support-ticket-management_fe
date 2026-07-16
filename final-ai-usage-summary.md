# Final AI Usage Summary — fe-nextjs

Structured summary of AI-assisted development for assessment submission.

Companion docs: [`tool-workflow.md`](tool-workflow.md), [`reflection.md`](reflection.md), [`ai-prompts/`](ai-prompts/).

## Tools used

| Tool | Role |
|------|------|
| Cursor (Agent / Plan / chat) | Primary — planning, implementation, review, debugging |
| Cursor project rules (`.cursor/rules/*.mdc`) | Always-on / glob-attached conventions |
| Cursor prompts + skills | SDLC phase checklists (`/plan` … `/maintain`) |
| Figma MCP (when used) | Design → layout reference for login / dashboard screens |

No other AI coding tools were required for core delivery.

## Time split (placeholders — fill actuals)

Approximate share of AI-assisted effort by SDLC phase. Replace with your measured percentages before submission.

| Phase | Placeholder % | Notes |
|-------|---------------|-------|
| Plan | ~15% | Feature plans, rendering strategy, risks |
| Design | ~10% | `tmsFetch` architecture, RSC/CC boundaries |
| Build | ~50% | Majority of Cursor sessions |
| Review | ~10% | `/review`, lint/typecheck, convention checks |
| Debug / Maintain | ~15% | Enum/UUID mismatches, cache, auth cookie issues |
| **Total** | **100%** | |

## Value-add matrix

| Task type | AI helpfulness | Human override rate | Notes |
|-----------|----------------|---------------------|-------|
| Feature planning | High | Low–medium | Plans usually approved with small route/scope edits |
| UI scaffolding (MUI + SCSS) | High | Low | Matched existing patterns well |
| RTK Query / `tmsFetch` wiring | High | Low | Strong once interceptor existed |
| Zod + API contract | Medium | High | Needed Swagger-driven corrections |
| Enum / ID mappers | Medium | Medium | AI drafted; human verified against live API |
| Route / RSC boundaries | Medium | Medium | Human pushed client boundary down |
| Debugging live API | Medium | High | Human reproduction against backend essential |
| Cleanup (mocks, stale todos) | Low | High | Often deferred |

## Artifacts produced with AI assistance

| Category | Count (approx.) | Location |
|----------|-----------------|----------|
| Feature plans | 10 | `.cursor/plans/*.plan.md` |
| SDLC prompts (living) | 6 | `.cursor/prompts/` (`plan`, `design`, `build`, `review`, `release`, `maintain`) |
| Personas | 5 | `.cursor/prompts/personas/` |
| Rules | 3 | `.cursor/rules/*.mdc` |
| Skills | 8 | `.cursor/skills/*/SKILL.md` |
| Curated assessment prompts (SDLC) | 7 | `ai-prompts/{planning,design,implementation,testing,debugging,code-review,documentation}.md` |
| Curated milestone prompts | 5 | `ai-prompts/milestones/` |
| Assessment root docs | ~17 | root `*.md` (requirements, acceptance, design, api-contract, etc.) |
| Cursor workflow briefs | 2 | `tool-specific/cursor-workflow/` (pointers) |

## Prompts that worked best vs needed correction

| Curated file | Worked well | Needed heavy correction |
|--------------|-------------|-------------------------|
| [`milestones/01-auth-and-tmsfetch.md`](ai-prompts/milestones/01-auth-and-tmsfetch.md) | Interceptor + cookie auth architecture | Login path evolved (Server Action vs RTK mutation) |
| [`milestones/02-dashboard-and-tickets-ui.md`](ai-prompts/milestones/02-dashboard-and-tickets-ui.md) | Shell + list UI from design | Status route shape; search left unwired |
| [`milestones/03-api-endpoints-and-integration.md`](ai-prompts/milestones/03-api-endpoints-and-integration.md) | End-to-end live wiring plan | Enum casing, UUIDs, field names vs first draft |
| [`milestones/04-ticket-detail-and-comments.md`](ai-prompts/milestones/04-ticket-detail-and-comments.md) | Component decomposition | Mock→live cutover details |
| [`milestones/05-role-nav-and-review.md`](ai-prompts/milestones/05-role-nav-and-review.md) | JSON-driven nav by role | Cookie/JWT decode edge cases |

## Where AI added the most value

1. Establishing and repeating the `tmsFetch` + `injectEndpoints` pattern.
2. Turning approved plans into multi-file implementations with consistent naming and folder layout.
3. Producing reviewable plans that made human approval cheap.

## Where humans stayed essential

1. Validating against the real backend Swagger and live responses.
2. Deciding product gaps (ship UI-only vs wire vs remove).
3. Security invariants (token never on the client) and release sign-off.

## Review gate

Before external submission, confirm:

- [ ] Time-split percentages filled with real estimates
- [ ] `ai-prompts/` contains no credentials, tokens, or PII
- [ ] Known gaps in [acceptance-criteria.md](acceptance-criteria.md) still match the codebase
- [ ] [candidate-info.md](candidate-info.md) filled
- [ ] [test-results.md](test-results.md) recorded
