# Prompt: Documentation

> Paraphrased assessment example. Mirrors `/design` Mode B + [`.cursor/skills/documentation/SKILL.md`](../.cursor/skills/documentation/SKILL.md). No secrets.

## How it was invoked

When capturing ADRs or assessment docs: ask Cursor to document decisions without inventing APIs.

## Prompt (paraphrased)

```
Document the tmsFetch architecture decision for assessment submission.

Write a short ADR section suitable for design-notes.md:
- Context, decision, alternatives rejected, consequences
- Link to src/lib/tms-fetch.ts and baseApi
- Do not duplicate the entire .cursor/README.md — link it

Also suggest which assessment root docs should cross-link this ADR
(README map, tool-workflow, api-contract).
```

## Typical AI output

ADR prose folded into [design-notes.md](../design-notes.md); cross-links in README / tool-workflow.

## Human gate

- Keep docs honest about gaps (no test runner, unwired search)
- Prefer links to `.cursor/plans/` over pasting large code blocks

## Related

- [design-notes.md](../design-notes.md)
- [README.md](../README.md)
- [.cursor/skills/documentation/SKILL.md](../.cursor/skills/documentation/SKILL.md)
