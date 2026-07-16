# Code Review Notes — fe-nextjs

Review process used during development. Cursor: `/review` + [`.cursor/skills/code-review/SKILL.md`](.cursor/skills/code-review/SKILL.md) + Reviewer persona.

Remediation tracking: [review-fixes.md](review-fixes.md).

## Severity levels

| Level | Definition | Must fix before merge? |
|-------|------------|------------------------|
| **Blocker** | Security hole, runtime crash risk, broken RSC/CC boundary, token exposure | Yes |
| **Required** | Convention violation, missing a11y, layer violation, dead code | Yes |
| **Suggestion** | Readability / minor style | No |

## Checklist focus areas (project-specific)

- RSC / Client boundary — no unnecessary `'use client'`; serializable props
- Auth — httpOnly cookie only; no token in Redux; `AuthWrapper` in feature layouts
- Data fetching — RTK Query only in client; `injectEndpoints` only; `API_ENDPOINTS` used
- Forms — Zod + Controller; `role="alert"` for API errors
- SCSS — no duplicate `@use 'abstracts'` (auto-injected)

## Representative findings (historical)

| Severity | Finding | Outcome |
|----------|---------|---------|
| Blocker | Risk of storing JWT in Redux / client storage | Prevented by rules + review; cookie-only path kept |
| Required | Pages marked `'use client'` wholesale | Pushed boundary down to Client leaves |
| Required | API enum/ID contract drift vs Swagger | Zod + `ticket-mappers.ts`; endpoints plan |
| Required | Hardcoded / invented API paths | Rebuilt `API_ENDPOINTS` from Swagger |
| Suggestion | Header search / duration filter UI-only | Deferred — documented gaps |
| Suggestion | Orphan mock JSON after live migration | Deferred cleanup |
| Suggestion | Missing `error.tsx` on some routes | Deferred |

## How reviews were run

1. Implement against approved plan in `.cursor/plans/`
2. `/review` on the diff with Reviewer persona
3. Triage severity; fix Blockers/Required
4. Record deferred items in acceptance gaps
5. `/release` checklist before treating milestone as shippable

## Related docs

- [review-fixes.md](review-fixes.md)
- [debugging-notes.md](debugging-notes.md)
- [ai-prompts/code-review.md](ai-prompts/code-review.md)
- [acceptance-criteria.md](acceptance-criteria.md)
