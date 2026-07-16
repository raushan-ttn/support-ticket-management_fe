# Role-Based Nav and Review

> Paraphrased / reconstructed from plan overviews. Not a verbatim chat transcript. No secrets.

## Context given to AI

- JWT in httpOnly cookie; role expected as `ADMIN` | `AGENT`
- Existing `DashboardWrapper` / `Sidebar`
- `/build` for nav; `/review` + `/release` skills for verification checklists
- [`.cursor/skills/testing/SKILL.md`](../../.cursor/skills/testing/SKILL.md) and [`.cursor/skills/release/SKILL.md`](../../.cursor/skills/release/SKILL.md)

## Prompt (paraphrased)

Add a server-only helper to read the JWT role from the auth cookie. Drive Sidebar navigation from sample JSON per role (no hardcoded labels in the component). Show three nav links plus a bottom Logout for both `ADMIN` and `AGENT`. Ensure `/user/me` resolves under the same auth + dashboard shell.

After feature work, run convention/security review and the release checklist (typecheck, lint, build, auth smoke, no token in client state).

## AI output

Plan produced and implemented:

- [`.cursor/plans/role-based_sidebar_nav_66b03f20.plan.md`](../../.cursor/plans/role-based_sidebar_nav_66b03f20.plan.md)

Key artifacts: `getAuthRoleFromCookie` in `global-helper.ts`, sidebar nav JSON + Zod types, async `DashboardWrapper` passing role, `/user/me` route + profile wiring (profile live data via API integration).

Review/release used project skills rather than a separate plan file.

## Human adjustments

- Nav config path settled on data/constants JSON loaded by role key.
- Logout uses `logoutAction` + Redux `clearCredentials` + redirect to `/`.
- Manual E2E remains the verification path — no automated test runner yet.

## Related

- [ai-prompts/README.md](../README.md) — full prompt index
- [implementation-plan.md](../../implementation-plan.md) — milestone order
- [code-review-notes.md](../../code-review-notes.md) — review findings from this milestone
- [review-fixes.md](../../review-fixes.md) — fixed vs deferred items
