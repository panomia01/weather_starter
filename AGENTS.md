# Weather Starter

Weather Starter is a TypeScript app with an Express backend and React frontend for saving Singapore locations and displaying persisted weather snapshots.

Run commands from the repository root; database and migration paths depend on the working directory.

Type-check without emitting files:

```sh
npx tsc -p frontend/tsconfig.json --noEmit
npx tsc -p backend/tsconfig.json --noEmit
```

Read the guidance relevant to the task:

- [Development commands and configuration](docs/agents/development.md) — setup, running, building, health checks, and tooling limitations.
- [Architecture and data flow](docs/agents/architecture.md) — backend, frontend, APIs, and snapshot lifecycle.
- [TypeScript conventions](docs/agents/typescript.md) — module resolution and import rules.
- [Database and snapshot changes](docs/agents/database.md) — schema coordination, migrations, environment loading, and reset behavior.
- [Testing and validation](docs/agents/testing.md) — commands, API test setup, and UI checks.
