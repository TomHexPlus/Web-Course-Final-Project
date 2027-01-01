# Web Course Final Project

Keep phase 1 in `frontend/` using React and TypeScript. Reserve `backend/` for Django in phase 2. Read `docs/phase-1-plan.md` and `frontend/README.md` before changing the feature.

- Work on one issue per branch. Write down expected behavior and edge cases first. Record decisions, limitations and checks in the feature plan or PR.
- Preserve Persian RTL layout, visible keyboard focus and nearby accessible error messages. Keep emails and codes readable in LTR.
- Keep storage and transport out of form components. Read the contract in `frontend/src/auth/types.ts`. Never accept a role from a registration payload.
- Use fake inputs only. Do not commit credentials, local environment files, generated builds or dependency folders.
- Run `npm run build` from `frontend/` and check the user-visible behavior. For regressions, reproduce the failure first. Add the automated test command to the repository README when the suite is introduced.
- Keep commits attributable to their actual authors. Have the team review AI-assisted changes and explain their behavior before merging.
