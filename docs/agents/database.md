# Database and snapshot changes

## Schema coordination

When changing snapshot fields, update the backend schema (`backend/src/schema.ts`), weather assembly (`backend/src/weather.ts`), database mappings (`backend/src/db.ts`), and frontend types/rendering together. Generate and include migrations when the persisted schema changes.

| Task | Command | Behavior |
| --- | --- | --- |
| Generate migrations | `npm run db:generate` | Generates SQL and metadata in `backend/drizzle` from `backend/src/schema.ts`. |
| Apply migrations | `npm run db:migrate` | Uses root `drizzle.config.ts`; the app also migrates automatically when opening its database. |
| Reset local database | `npm run reset` | Deletes the selected SQLite database and WAL/SHM files. Stop the server first; saved locations are removed. |

## Paths and environment loading

Run server and database commands from the repository root. Database and migration paths depend on `process.cwd()`; workspace-local backend startup can create an unintended `backend/backend/` data directory or fail to find migrations.

The default database is `backend/weather.db`; `DATABASE_PATH` overrides it. Export configuration explicitly for Drizzle CLI and reset scripts, which do not load `.env` themselves. The server loads `.env` through `dotenv/config`.

Database initialization and migration happen on import. See [testing guidance](testing.md) before adding database-backed tests.
