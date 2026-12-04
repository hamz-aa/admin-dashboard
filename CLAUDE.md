# CLAUDE.md - project rules

## Product vision

This repo started as the "Ecomvision" tutorial-style MERN admin dashboard. It is being turned into a **full commerce platform** for the owner's portfolio and freelancing work:

- a **customer storefront** (a new app, added later next to `client/` and `server/`),
- this **admin** as the back-office,
- real login and roles, real create / edit / delete,
- orders and checkout in **test mode**,
- analytics.

The current state is the foundation only: a read-only dashboard over seeded data. Work arrives as small, separate tasks.

## Working rules

- **One task per branch and PR.** Branch from `main`, name it `type/short-name` (e.g. `chore/project-foundation`). Small logical commits. Push the branch; the owner opens the PR by hand (do not run `gh pr create`).
- **Local-first.** Everything runs on the owner's machine against a local MongoDB in Docker. Do not deploy and do not touch any real external service (payment providers, email, cloud DBs, analytics, third-party APIs) until told. Use test/mocked modes.
- **Never commit secrets.** No `.env` files, keys or tokens. Only `.env.example` files are tracked. Every new variable goes into the matching `.env.example` with a short comment and into the README table.
- **Other projects share this PC** (e.g. Kinora). Never stop or touch any process or Docker container you did not start. Check that ports are free before using them; 27017 and 27018 are taken by other projects.
- **Tests only for what is required.** Cover the behavior a task introduces (auth rules, money/order maths, critical endpoints). No exhaustive case lists, no tests for trivial code.
- **No drive-by changes.** Do not upgrade dependencies, redesign the UI or add features outside the task. Note problems you find in the PR text instead.
- Match existing style; run `npm run format` and `npm run lint` before committing.

## Stack and layout

MERN, JavaScript (ES modules), npm only (Node >= 24, see `.nvmrc`).

```
package.json            root scripts only (concurrently, prettier)
docker-compose.dev.yml  MongoDB for development (host port 27117 by default)
client/                 React 18 + Vite + MUI + Redux Toolkit (RTK Query) + Nivo charts
  src/config.js         the only place the API address is read
  src/state/api.js      all API endpoints
  src/scenes/*          one folder per page; src/components/* shared pieces
server/                 Express + Mongoose
  config.js             loads env, fails fast when a variable is missing
  index.js              app + routes; seed.js is the seed CLI
  routes/ controllers/ models/ data/
```

## How to run

```
npm run install:all       # or: npm run ci:all (clean install from lockfiles)
cp server/.env.example server/.env ; cp client/.env.example client/.env
npm run db:up             # MongoDB in Docker
npm run seed              # idempotent; npm run seed:reset wipes and reseeds
npm run dev               # server (PORT, default 9100) + client (Vite, 5173)
npm run lint | format | format:check | build | test
npm run db:down
```

## Skills to use

Skills available in the Claude Code session and when to use them:

| Task                                                                 | Skill                                                                  |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Launch the app and confirm a change really works                     | `run`                                                                  |
| Visual / browser check, screenshots, console errors                  | `claude-in-chrome` (Chrome tools); scripted Playwright for many pages  |
| Charts, KPI tiles, dashboard layouts (analytics work)                | `dataviz`                                                              |
| Review the diff before pushing                                       | `code-review`, then `simplify` for cleanups                            |
| Security pass (auth, roles, input validation, payments in test mode) | `security-review`                                                      |
| Hard design decisions with trade-offs (data model, auth approach)    | `llm-council:llm-council`                                              |
| Changing Claude Code settings, hooks, permissions                    | `update-config`                                                        |
| Reports as Word / PDF / slides / spreadsheets if asked               | `anthropic-skills:docx`, `pdf`, `pptx`, `xlsx`                         |
| Commit, push and PR handling                                         | `ship-local` and `steward` (only when the owner types /ship, /steward) |

There is no dedicated front-end-design or testing skill installed in this setup; for UI work follow the existing MUI theme in `client/src/theme.js`. Re-check the available skills at the start of a task and update this table when they change.
