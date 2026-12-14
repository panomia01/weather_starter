# Development commands and configuration

## Setup

This repository uses npm workspaces (`frontend` and `backend`) with one root `package-lock.json`. Run commands from the repository root.

- Install dependencies with `npm ci`; use `npm install` when intentionally updating dependencies.
- Node must support built-in `node:sqlite` and the installed Vite 7 release. No Node version is pinned. Check compatibility with `node --input-type=module -e "import { DatabaseSync } from 'node:sqlite'; console.log(typeof DatabaseSync)"` and the `engines.node` field in `node_modules/vite/package.json`.
- For optional server configuration, copy `.env.example` to `.env`. `WEATHER_API_KEY` enables higher data.gov.sg rate limits; basic usage does not require a key.

## Commands

| Task | Command | Behavior |
| --- | --- | --- |
| Development | `npm run dev` | Express with Vite middleware through Portless; normally `http://weather-starter.localhost:1355`. |
| Full build | `npm run build` | Type-checks and builds the frontend, then compiles the backend; outputs `frontend/dist` and `backend/dist`. |
| Frontend build | `npm run build -w frontend` | TypeScript check followed by Vite build. |
| Backend build | `npm run build -w backend` | Compiles backend TypeScript. |
| Production server | `npm start` | Requires a build; defaults to `http://127.0.0.1:3000`, configurable with `PORT`. |
| Health check | `npm run doctor` | Checks `/health` and `/api/locations` on a running server; defaults to port 3000. |
| Development health check | `WEATHER_STARTER_URL=http://weather-starter.localhost:1355 npm run doctor` | Targets the default Portless URL. |

For test commands, see [testing](testing.md). For migration and reset commands, see [database guidance](database.md).

## Runtime configuration and tooling limitations

- `PORTLESS_PORT` defaults to `1355`; `PORTLESS_HTTPS` defaults to `0`.
- Pino logs to stdout and `backend/logs/app.log` by default. Override with `LOG_LEVEL` and `LOG_FILE_PATH`.
- `frontend/.env.local.example` describes older API-target settings. The current API client and Vite configuration do not use those variables; requests use relative `/api` paths.
- There is no lint script or ESLint configuration, despite installed dependencies. `npm run lint` is unavailable.
- Prettier is installed without a repository configuration or format script. Optional targeted check: `npx prettier --check <changed-files>`.
- The Husky pre-commit file is empty and enforces no checks.
