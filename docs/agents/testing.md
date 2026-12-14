# Testing and validation

## Commands

| Task | Command |
| --- | --- |
| All tests | `npm test` |
| Watch tests | `npm run test:watch` |
| One test file | `npm test -- backend/src/routes/locations.test.ts` |

Additional Vitest filters can follow `--`.

For code changes, run `npm test` and `npm run build`. There is no frontend/browser test suite configured; inspect affected UI behavior in the running app when changing components or styles.

## API and database test setup

- Tests live in `backend/src/**/*.test.ts`. Root `vitest.config.ts` uses Node, forked workers, disabled file parallelism, and test/silent logging settings.
- Existing API tests use Supertest, a temporary SQLite database, and an injected weather client, avoiding real provider requests. Use `createApp` with `serveFrontend: false` and `enableRequestLogging: false` to isolate API tests.
- Set `DATABASE_PATH` before dynamically importing the server/database: database initialization happens on import. Close the database and remove temporary files afterward.
