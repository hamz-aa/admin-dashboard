# Admin Dashboard

A MERN admin dashboard that is being grown into a **full commerce platform**: a customer storefront, this admin as the back-office, real login and roles, create / edit / delete, orders and checkout in test mode, and analytics.

## Current state

Foundation stage. Today the app is a **read-only** admin over seeded sample data:

- Pages: Dashboard, Products, Customers, Transactions, Geography, Overview, Daily, Monthly, Breakdown, Admin, Performance.
- No login yet: every API endpoint is public. Do not expose it to the internet.
- Local development only (MongoDB in Docker, seeded demo data).

Not built yet: storefront, authentication and roles, editing data, checkout, deployment.

## Tech stack

- Client: React 18, Vite, Material UI, Redux Toolkit (RTK Query), Nivo charts
- Server: Node.js, Express, Mongoose
- Database: MongoDB 7 (Docker for development)

## Prerequisites

- Node.js 24 or newer (`nvm use` reads `.nvmrc`) and npm
- Docker (for the local MongoDB)

## Setup

```bash
npm run install:all                 # installs root, client and server
cp server/.env.example server/.env  # Windows PowerShell: Copy-Item
cp client/.env.example client/.env
npm run db:up                       # start MongoDB
npm run seed                        # load sample data
npm run dev                         # server + client together
```

Open http://localhost:5173. The API listens on http://localhost:9100.

If a port is already used on your machine, change `MONGO_HOST_PORT` (shell environment, read by `docker-compose.dev.yml`), `PORT` and the matching URLs in the `.env` files.

## Scripts (run from the repo root)

| Script                            | What it does                                           |
| --------------------------------- | ------------------------------------------------------ |
| `npm run install:all` / `ci:all`  | Install (or clean-install) root, client and server     |
| `npm run dev`                     | Start server (nodemon) and client (Vite) together      |
| `npm run lint`                    | ESLint for client and server                           |
| `npm run format` / `format:check` | Prettier write / check                                 |
| `npm run build`                   | Production build of the client                         |
| `npm test`                        | Run tests (none yet)                                   |
| `npm run db:up` / `db:down`       | Start / stop the dev MongoDB container                 |
| `npm run seed`                    | Add missing sample data (safe to run repeatedly)       |
| `npm run seed:reset`              | Wipe the seeded collections and load sample data again |

## Environment variables

| Variable            | File                       | Required | Default in example                          | Purpose                                 |
| ------------------- | -------------------------- | -------- | ------------------------------------------- | --------------------------------------- |
| `MONGO_URL`         | `server/.env`              | yes      | `mongodb://localhost:27117/admin-dashboard` | MongoDB connection string               |
| `PORT`              | `server/.env`              | yes      | `9100`                                      | Port of the API server                  |
| `VITE_APP_BASE_URL` | `client/.env`              | yes      | `http://localhost:9100`                     | API address used by the client          |
| `MONGO_HOST_PORT`   | shell env (docker compose) | no       | `27117`                                     | Host port for the dev MongoDB container |

The server exits with a clear message when `MONGO_URL` or `PORT` is missing; the client throws when `VITE_APP_BASE_URL` is missing.

## Project layout

See `CLAUDE.md` for the folder layout and the working rules.
