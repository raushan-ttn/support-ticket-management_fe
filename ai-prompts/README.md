# AI Prompts — fe-nextjs

Curated prompts used with **Cursor** during assessment development. Not verbatim chat transcripts. **Never** paste JWT tokens, passwords, or `.env` values here.

Living Cursor config (what agents actually load): [.cursor/README.md](../.cursor/README.md).

## Layout

| Folder / file | Purpose |
|---------------|---------|
| **SDLC phase files** (this directory) | Assessment examples aligned to `/plan` … `/maintain` |
| [`milestones/`](milestones/) | Feature-specific reconstructions tied to `.cursor/plans/` |

## SDLC phase prompts

| File | Cursor prompt | Persona / skills |
|------|---------------|------------------|
| [planning.md](planning.md) | `/plan` | Planner + planning skill |
| [design.md](design.md) | `/design` | Architect + performance, documentation |
| [implementation.md](implementation.md) | `/build` | Implementer + implementation skill |
| [testing.md](testing.md) | `/review` (verify) | Reviewer + testing skill |
| [debugging.md](debugging.md) | `/maintain` | Debugger + debugging skill |
| [code-review.md](code-review.md) | `/review` | Reviewer + code-review skill |
| [documentation.md](documentation.md) | `/design` Mode B | Architect + documentation skill |

## Milestone prompts

| File | Covers |
|------|--------|
| [milestones/01-auth-and-tmsfetch.md](milestones/01-auth-and-tmsfetch.md) | Interceptor + login + route guard |
| [milestones/02-dashboard-and-tickets-ui.md](milestones/02-dashboard-and-tickets-ui.md) | Shell + list + URL filters |
| [milestones/03-api-endpoints-and-integration.md](milestones/03-api-endpoints-and-integration.md) | Endpoints + live Zod wiring |
| [milestones/04-ticket-detail-and-comments.md](milestones/04-ticket-detail-and-comments.md) | Detail, comments, create form |
| [milestones/05-role-nav-and-review.md](milestones/05-role-nav-and-review.md) | Role sidebar + review/release |

## Related assessment docs

- [tool-workflow.md](../tool-workflow.md)
- [implementation-plan.md](../implementation-plan.md)
- [final-ai-usage-summary.md](../final-ai-usage-summary.md)
- [requirements-analysis.md](../requirements-analysis.md)
- [acceptance-criteria.md](../acceptance-criteria.md)
- [design-notes.md](../design-notes.md)
