# Tests — fe-nextjs

No automated test files are checked in yet. There is no `test` script in `package.json`.

## Current verification

| Layer | Where |
|-------|--------|
| Strategy | [test-strategy.md](../test-strategy.md) |
| Results log | [test-results.md](../test-results.md) |
| Acceptance | [acceptance-criteria.md](../acceptance-criteria.md) |
| Cursor skill | [.cursor/skills/testing/SKILL.md](../.cursor/skills/testing/SKILL.md) |

Run before PR:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Then complete the manual smoke checklist in `test-results.md`.

## Future layout (when a runner is added)

```
tests/
  e2e/          # Playwright smoke (login → list → detail)
  unit/         # optional shared fixtures; or co-locate __tests__ under src/
README.md       # this file
```

Recommended stack (from testing skill): Vitest + React Testing Library + MSW; Playwright for E2E.
