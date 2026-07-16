# Review Fixes — fe-nextjs

What changed after Cursor `/review` (and human triage) versus what was deferred.

Source notes: [code-review-notes.md](code-review-notes.md), [debugging-notes.md](debugging-notes.md), [reflection.md](reflection.md).

## Fixed

| Finding | Fix | Where |
|---------|-----|-------|
| JWT must not live on the client | httpOnly cookie via `setAuthCookieAction` / `logoutAction`; Redux user only | `src/lib/cookies.ts`, `src/actions/auth-actions.ts`, `authSlice` |
| Over-eager client pages | RSC pages + Client leaf components | `src/app/**/page.tsx`, feature components |
| UPPERCASE API enums vs UI slugs | Zod API enums + `ticket-mappers.ts` | `src/types/ticket.ts`, `src/lib/ticket-mappers.ts` |
| Numeric mock ids vs UUID API | UUID schemas and route params | types + ticket detail page |
| Drifted / invented endpoints | Swagger-aligned `API_ENDPOINTS` | `src/constants/api-endpoints.ts` |
| Stale list after mutations | `providesTags` / `invalidatesTags` on ticket & comment APIs | `src/services/*-api.ts` |
| Login not aligned with interceptor | `useLoginMutation` + skipAuth + cookie action | `auth-api`, `LoginForm` |
| Comment field naming | `message` field per API | `comment-api`, `createCommentSchema` |

## Deferred (documented, not blockers for this submission)

| Finding | Why deferred | Tracked in |
|---------|--------------|------------|
| Header search unwired | Product polish; needs list query param design | [acceptance-criteria.md](acceptance-criteria.md) |
| Duration filter UI-only | Same | acceptance criteria |
| Orphan `src/data/*.json` mocks | Cleanup after live cutover; low risk if unused | requirements / gaps |
| Missing `error.tsx` on some segments | Nice-to-have error boundaries | gaps |
| Automated test runner | Explicitly out of scope for current delivery | [test-strategy.md](test-strategy.md) |
| Early login plan frontmatter still `pending` | Superseded by later plans; docs honesty issue only | [implementation-plan.md](implementation-plan.md) |

## Verification after fixes

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Plus manual smoke in [test-results.md](test-results.md).

## Related docs

- [code-review-notes.md](code-review-notes.md)
- [pr-description.md](pr-description.md)
- [final-ai-usage-summary.md](final-ai-usage-summary.md)
