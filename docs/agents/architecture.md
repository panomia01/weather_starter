# Architecture and data flow

## Runtime and backend

- `scripts/dev.mjs` starts `portless run --name weather-starter tsx watch backend/src/server.ts`. Express and Vite share one Node process and origin.
- `backend/src/server.ts` exports the testable `createApp` factory, installs JSON parsing and request logging, and mounts routes. Development uses Vite middleware; production serves `frontend/dist` with an SPA fallback.
- `backend/src/routes/locations.ts` handles listing, creating, retrieving, deleting, and refreshing locations under `/api/locations`. Coordinates must fall within Singapore; duplicate coordinate pairs are rejected. The router accepts an injected `WeatherClient`.
- `backend/src/weather.ts` implements `SingaporeWeatherClient`: it fetches data.gov.sg forecasts, station readings, UV and air quality data, matches nearby areas/stations, and assembles a snapshot. Requests run concurrently; individual feed failures fall back to missing values or empty forecasts.
- `backend/src/schema.ts` defines the Drizzle `locations` table and stored snapshot shape. `backend/src/db.ts` uses Node's synchronous SQLite API behind Drizzle's SQLite proxy adapter, migrates on import, and provides data access helpers. Forecast arrays use JSON columns.
- `backend/src/logger.ts` configures Pino. `POST /api/logs` receives frontend interaction events; `GET /health` provides the health endpoint.

## Frontend

- `frontend/src/main.tsx` mounts React; `App.tsx` wraps the UI in `StoreProvider` and renders `Layout`.
- `frontend/src/state/store.tsx` owns locations, selection, loading/error state, and create/refresh/delete actions through React context. Components access state with `useStore` and `useSelectedLocation`.
- `frontend/src/api.ts` centralizes relative `/api` requests, JSON/error handling, and best-effort interaction logging. Express serves the frontend and API from the same origin.
- `frontend/src/components/` contains the sidebar, add-location form, weather detail hero, forecast strips, metric tiles, icons, formatting helpers, and theme selector. Theme selection persists in browser local storage.
- `frontend/src/types.ts` defines frontend API types separately from the backend snapshot interfaces.
- Styling uses Tailwind configuration and `frontend/src/index.css`, including theme styles.

## Snapshot lifecycle

The browser loads saved locations from SQLite through the API. Creating a location stores a placeholder, fetches weather, then persists and returns the snapshot; a handled provider failure leaves the created location available. Manual refresh fetches and stores another snapshot. Listing locations reads persisted snapshots rather than contacting weather providers. Frontend mutations reload the location list through the store.

The README feature tasks describe proposed work and may include features already implemented. Use the source code to determine current behavior.
