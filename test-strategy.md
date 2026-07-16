# Test Strategy — fe-nextjs

Primary AI tool for verification prompts: **Cursor** `/review` (testing mode) and [`.cursor/skills/testing/SKILL.md`](.cursor/skills/testing/SKILL.md).

## Current state

No automated test runner is configured (`package.json` has no `test` script; no `*.test.*` / `*.spec.*` files yet).

Verification today:

1. **Automated gates** — TypeScript, ESLint, production build
2. **Structured manual smoke** — auth, list, detail, comments, create, role actions, logout
3. **Security checks** — httpOnly cookie, no token in Redux / `document.cookie`, no browser→backend direct calls

Results log: [test-results.md](test-results.md). Placeholder folder: [tests/README.md](tests/README.md).

## Automated checks (always before PR / release)

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Optional if configured: `npm run format:check`.

Release checklist: [`.cursor/skills/release/SKILL.md`](.cursor/skills/release/SKILL.md).

## Manual verification protocol

For every feature change, cover (summary; full detail in testing skill):

| Area | What to confirm |
|------|-----------------|
| Client interactivity | RTK Query loads; mutations update UI without full reload |
| Forms | Empty/invalid Zod errors; loading disabled submit; success feedback |
| API errors | Blocked network → error UI / `role="alert"` |
| Auth | Unauthenticated redirect; cookie set/cleared; no token on client |
| RSC/CC boundary | No hydration mismatch; no `window is not defined` |
| Responsive | Spot-check mobile / tablet / desktop |

Acceptance checklist: [acceptance-criteria.md](acceptance-criteria.md).

## Future roadmap (when a runner is added)

Recommended: **Vitest** + **React Testing Library** + **MSW**, plus **Playwright** for smoke E2E.

### Unit / integration targets

- Zod schemas (valid/invalid)
- `authSlice` reducers
- Cookie helpers (mock `next/headers`)
- LoginForm / AuthWrapper / `tmsFetch` with MSW

### Do not mock

- Real `makeStore()` for Redux tests
- Do not mock RTK Query hooks — intercept at network (MSW)
- Do not mock `fetch` ad hoc — use MSW handlers

### Suggested layout (future)

```
tests/
  e2e/          # Playwright smoke
  unit/         # or co-located __tests__ under src/
```

See [tests/README.md](tests/README.md).

## Related docs

- [test-results.md](test-results.md)
- [acceptance-criteria.md](acceptance-criteria.md)
- [ai-prompts/testing.md](ai-prompts/testing.md)
