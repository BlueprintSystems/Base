## Code structure

Each NPM workspace has an `AGENTS.md` with extra information, including commands to run.

- `backend/`: Hono API on Node.js with SQLite and Drizzle ORM
- `frontend/`: Preact app with Vite, TailwindCSS, and DaisyUI

## Commands

Run from the repository root.

- Setup information and database usage: See `README.md`
- Verification checklist: `npm run fmt` (outputs files changed), `npm run lint`, `npm run test`

## Conventions

If data manipulation is required, the clearest way is usually using methods of the appropiate class (`Array`, `Iterator`, etc), as well as `for..of` (preferred over `forEach`). Avoid numeric for loops (`for (let i = ...; i < ...; i++) {...}`) as much as possible.

Commits must be in `<project>: <short description>` format. `<project>` is any of the NPM workspaces provided, or the special value "all" for edits affecting every project (e.g. setup, global CI, monorepo-wide docs). The short description includes the kind of change performed. If the given project has been intentionally left broken (as in, can't start at all or similar, not just red-phase test failures), put `[BROKEN]` at the start of the short description.

Testing conventions that win over the `javascript-testing-expert` skill: Arrange-Act-Assert comments must not be present, but visual separation must be there. `*.test.ts` is preferred over `*.spec.ts`.
