# Prompt: Debugging

> Paraphrased assessment example. Mirrors Cursor `/maintain` Mode A + Debugger persona + [`.cursor/skills/debugging/SKILL.md`](../.cursor/skills/debugging/SKILL.md). No secrets.

## How it was invoked

In Cursor chat: `/maintain` with symptom + reproduction steps; `@`-mention failing files.

## Prompt (paraphrased)

```
Bug: ticket status filter and badges look wrong after switching list to live API.
Repro: log in → /tickets → click In Progress stat → list empty or wrong labels.
Expected: tickets with API status IN_PROGRESS appear; UI shows in-progress.

Trace: TicketsPage → useGetTicketsQuery → tmsFetch → response Zod → UI mapping.
Classify: contract vs UI vs cache.
Propose the smallest fix (prefer mappers over rewriting the list UI).
Do not store tokens or paste response bodies that contain secrets.
```

## Typical AI output

Root cause: UPPERCASE API enums vs UI slugs → add/adjust `ticket-mappers.ts` and Zod API enums. Logged in [debugging-notes.md](../debugging-notes.md).

## Human gate

- Confirm against live Network/Server Action payloads
- Accept smallest fix; reject broad rewrites

## Related

- [debugging-notes.md](../debugging-notes.md)
- [.cursor/prompts/maintain.md](../.cursor/prompts/maintain.md)
- [milestones/03-api-endpoints-and-integration.md](milestones/03-api-endpoints-and-integration.md)
