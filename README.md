# Project summary — monorepo1

This is to summarize the entire monorepo structure and how to work with the packages.

Packages

- `interface-package` — shared TypeScript interfaces used for type-safety across packages.
- `function-package` — shared utility functions and helpers.
- `implementation-package` — concrete implementations that consume interfaces and utilities.
- `main-program` — top-level program that composes the above and serves as the runnable entrypoint.

Quick setup

From the repository root (if you have workspaces configured) run:

```bash
npm install
```

Or install per-package:

```bash
cd interface-package && npm install
cd ../function-package && npm install
cd ../implementation-package && npm install
cd ../main-program && npm install
```

Build & run

```bash
# build packages (example per package)
cd main-program && npm run build
node dist/index.js
```

Development notes

- Keep `interface-package` stable to avoid breaking downstream packages.
- Use local workspaces or `npm link` during development to ensure correct local dependencies.

This is a quick summary; recommend moving this content to the repository root `README.md` after review.
