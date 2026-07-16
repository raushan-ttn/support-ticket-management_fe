# Prompt: Code Review

> Paraphrased assessment example. Mirrors Cursor `/review` + Reviewer persona + [`.cursor/skills/code-review/SKILL.md`](../.cursor/skills/code-review/SKILL.md). No secrets.

## How it was invoked

After implementation: `/review` with the diff or `@`-mentioned files.

## Prompt (paraphrased)

```
Review the recent tickets live-API integration diff.

Produce findings with: file path, line or region, severity (Blocker / Required / Suggestion),
and a concrete fix. Focus on:
- RSC/CC boundary
- Auth token storage (httpOnly only)
- injectEndpoints / API_ENDPOINTS usage
- Zod validation on responses
- a11y for form/API errors (role="alert")

Do not rewrite the feature. List deferred non-blockers separately.
```

## Typical AI output

Severity-classified findings → triage in [code-review-notes.md](../code-review-notes.md); remediations in [review-fixes.md](../review-fixes.md).

## Human gate

- Fix Blockers/Required before treating milestone done
- Document Suggestions as deferred gaps when intentional

## Related

- [code-review-notes.md](../code-review-notes.md)
- [review-fixes.md](../review-fixes.md)
- [.cursor/prompts/review.md](../.cursor/prompts/review.md)
