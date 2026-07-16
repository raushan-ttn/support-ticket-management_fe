# Prompt: Design

> Paraphrased assessment example. Mirrors Cursor `/design` + Architect persona + performance / documentation skills. No secrets.

## How it was invoked

In Cursor chat: `/design` — Mode A for architecture; Mode B for ADRs / docs.

## Prompt (paraphrased)

```
Design a global HTTP interceptor for this Next.js App Router app.

Constraints from core-architecture:
- Browser must not call the backend directly (no CORS).
- JWT must stay in an httpOnly cookie.
- RTK Query is the client API layer; one createApi only.

Propose: where the interceptor lives ('use server' vs Route Handler), how baseApi calls it,
how skipAuth works for login, and how FormData is supported.

Document the decision as a short ADR (trade-offs vs alternatives).
```

## Typical AI output

Architecture for `tmsFetch` + `baseApi` custom `baseQueryFn`, captured in plans and summarized in [design-notes.md](../design-notes.md).

## Human gate

- Confirm Server Action boundary (serializable args)
- Reject client-side token storage alternatives

## Related

- [design-notes.md](../design-notes.md)
- [milestones/01-auth-and-tmsfetch.md](milestones/01-auth-and-tmsfetch.md)
- [.cursor/prompts/design.md](../.cursor/prompts/design.md)
