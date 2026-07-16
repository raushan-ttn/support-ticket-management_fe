# Prompt: Implementation

> Paraphrased assessment example. Mirrors Cursor `/build` + Implementer persona + [`.cursor/skills/implementation/SKILL.md`](../.cursor/skills/implementation/SKILL.md). No secrets.

## How it was invoked

After an approved plan: `/build` with `@`-mention of the plan file and relevant source paths.

## Prompt (paraphrased)

```
Implement the approved plan @.cursor/plans/api_endpoints_ui_integration_a1e8677a.plan.md

Follow implementation order: types/Zod → feature-api injectEndpoints → store side-effect import
→ mappers → Client components → RSC page shells.

Constraints:
- RSC by default; push 'use client' down
- Use API_ENDPOINTS; no hardcoded paths
- No any; @/ imports only
- Minimal diff — do not rewrite unrelated files
- No console.log; no TODOs left behind

After code: ensure tsc and lint would pass on touched files.
```

## Typical AI output

Multi-file changes matching the plan todos (schemas, services, UI wiring). See milestone reconstructions under [`milestones/`](milestones/).

## Human gate

- Review RSC/CC boundary
- Verify against live Swagger responses (enums, UUIDs, field names)

## Related

- [implementation-plan.md](../implementation-plan.md)
- [.cursor/prompts/build.md](../.cursor/prompts/build.md)
- [milestones/03-api-endpoints-and-integration.md](milestones/03-api-endpoints-and-integration.md)
