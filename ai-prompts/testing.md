# Prompt: Testing

> Paraphrased assessment example. Mirrors Cursor `/review` verification mode + [`.cursor/skills/testing/SKILL.md`](../.cursor/skills/testing/SKILL.md). No secrets.

## How it was invoked

After a feature build: ask Cursor to run the manual verification protocol (no automated runner yet).

## Prompt (paraphrased)

```
Using the testing skill checklist, produce a manual smoke plan for the tickets live-API milestone.

Cover:
1. Automated gates: tsc --noEmit, lint, build
2. Auth: unauthenticated redirect, login cookie, logout clear, no token in Redux/document.cookie
3. List, status filter, detail UUID, comment create, create ticket
4. Status/assign role-gated behavior
5. Confirm no direct browser calls to NEXT_PUBLIC_API_BASE_URL

Output a checklist I can copy into test-results.md. Do not invent a test runner setup unless asked.
```

## Typical AI output

Checklist aligned with [test-strategy.md](../test-strategy.md) / [test-results.md](../test-results.md).

## Human gate

- Execute smoke against real backend
- Record pass/fail honestly, including deferred gaps

## Related

- [test-strategy.md](../test-strategy.md)
- [acceptance-criteria.md](../acceptance-criteria.md)
- [.cursor/skills/testing/SKILL.md](../.cursor/skills/testing/SKILL.md)
