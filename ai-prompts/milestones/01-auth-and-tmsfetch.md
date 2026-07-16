# Auth and tmsFetch

> Paraphrased / reconstructed from plan overviews. Not a verbatim chat transcript. No secrets.

## Context given to AI

- Stack constraints from `.cursor/rules/core-architecture.mdc` (always applied)
- SDLC prompts: `/plan` then `/build` (Implementer persona + implementation skill)
- Relevant paths: `src/lib/tms-fetch.ts`, `src/services/baseApi.ts`, `src/lib/cookies.ts`, `src/actions/auth-actions.ts`, `src/components/AuthWrapper/`, `src/app/page.tsx`, `src/app/tickets/layout.tsx`

## Prompt (paraphrased)

Introduce a `'use server'` global HTTP interceptor (`tmsFetch`) that handles GET/POST/PATCH/DELETE and FormData, wire it into `baseApi` as a custom `baseQueryFn`, and split RTK Query into per-feature services (`auth-api`, `ticket-api`, `comment-api`).

Then add an email/password login page matching the TTN design. Proxy backend calls server-to-server (no CORS). Store the JWT in an httpOnly cookie server-side. Protect all `/tickets/**` routes with an `AuthWrapper` Server Component. Keep the token out of Redux and the browser.

## AI output

Plans produced and implemented:

- [`.cursor/plans/tmsfetch_global_interceptor_b48c708c.plan.md`](../../.cursor/plans/tmsfetch_global_interceptor_b48c708c.plan.md)
- [`.cursor/plans/login_page_+_route_guard_f355fa26.plan.md`](../../.cursor/plans/login_page_+_route_guard_f355fa26.plan.md)

Key artifacts: `tmsFetch`, `setAuthCookieAction` / `logoutAction`, `LoginForm` + `useLoginMutation`, `AuthWrapper` in tickets layout.

## Human adjustments

- Login evolved from a pure Server Action `loginAction` fetch toward RTK Query `useLoginMutation` → `tmsFetch` (skipAuth) → `setAuthCookieAction` on success (aligned with the interceptor plan).
- Early login plan frontmatter may still list todos as `pending`; later work completed the same features.
- Cookie name / JWT role decoding refined when role-based sidebar was added.

## Related

- [ai-prompts/README.md](../README.md) — full prompt index
- [implementation-plan.md](../../implementation-plan.md) — milestone order
- [design-notes.md](../../design-notes.md) — `tmsFetch` ADR
