# Capstone CodeMie Development

A Task Manager application built with Node.js, Express, and SQLite. The app supports task creation, priority and due-date filtering, completion, and deletion.

## Requirements

- Node.js 20 or newer
- npm
- Playwright Chromium for end-to-end tests

## Run locally

```powershell
npm ci
npx playwright install chromium
npm start
```

Open <http://localhost:3000>. The health endpoint is <http://localhost:3000/api/health>.

The SQLite database is created as `tasks.db` in the repository by default. Set `DB_PATH` to use another database file; keep database files and credentials out of Git.

## Build and test

```powershell
npm run build
npm test
npm run test:junit
```

`npm run build` creates a self-contained `dist/` directory. Playwright tests run against a local server started by the Playwright configuration.

## Project layout

- `server.js`, `db.js`: Express API and SQLite persistence.
- `public/`: browser application.
- `tests/`: Playwright end-to-end and validation tests.
- `features/`: Gherkin behavior scenarios.
- The SDLC framework and its own audit tests live in a separate repository.

## Security and contribution notes

- Keep SQL parameterized and validate request data on the server.
- Do not commit `.env` files, database files, credentials, or generated test/build output.
- Review `AGENTS.md` before making changes. Pull requests require human review and must not be auto-merged.
