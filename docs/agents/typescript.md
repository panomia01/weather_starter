# TypeScript conventions

- Backend compilation uses strict TypeScript and NodeNext ESM resolution. Use `.js` extensions in local backend imports, including imports referencing TypeScript source files.
- Frontend compilation uses strict TypeScript, Vite's bundler resolution, and the React JSX transform. Follow its existing extensionless local imports.
- Frontend API types and backend snapshot interfaces are separate. For changes spanning those contracts, follow [database and snapshot guidance](database.md).

Both workspace type-check commands are listed in the root [AGENTS.md](../../AGENTS.md).
