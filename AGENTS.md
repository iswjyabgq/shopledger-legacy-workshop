# Repository Guidelines

## Project Structure & Module Organization

This is a legacy Node.js/Express application. `server.js` wires the app and routes; `routes/` contains API endpoints; `lib/` holds pricing, tax, inventory, orders, ledger, invoice, and reporting logic. The browser interface is in `public/` (`index.html`, `css/`, and `js/`). `config.js` contains runtime and shop settings. `data/db.json` is the local JSON datastore. Characterization tests live in `test/`; there is no separate source directory, and `node_modules/` is generated dependency content.

## Build, Test, and Development Commands

- `npm install` installs the dependencies declared in `package.json`.
- `npm start` launches the server at `http://localhost:3000` (or the port set by `PORT`).
- `node --test` runs characterization tests using Node's built-in test runner.
- `npm test` is not configured as a validation suite in the original project.

For manual checks, start the app and exercise the relevant UI or `/api` endpoint with representative data.

## Coding Style & Naming Conventions

Follow the existing CommonJS style (`require`/`module.exports`), two-space indentation, semicolons, and single-quoted strings. Use lowercase, descriptive filenames; use camelCase for functions and variables. Keep HTTP parsing and response handling in route modules, with reusable business rules in `lib/`. Avoid broad style rewrites in focused changes.

## Testing Guidelines

Write characterization tests before changing behaviour. Use in-memory inputs and never read or modify `data/db.json` in tests. Keep changes focused on the module the ticket concerns, and add no dependencies. Tests should pin current behaviour before a fix and then be updated to assert the corrected behaviour.

## Commit & Pull Request Guidelines

Recent commits use short, plain-language summaries, often describing the feature or fix. Keep commits focused and summaries specific. Pull requests should explain the user-visible change, list manual verification steps, link related issues when available, and include screenshots for UI changes.

## Data & Configuration

Treat `data/db.json` as application data, not disposable test output. Preserve existing records when editing storage behavior. Keep environment-specific values out of source changes; the app accepts `PORT` from the environment.
