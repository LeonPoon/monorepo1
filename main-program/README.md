# main-program

This is the top-level program that composes the packages in this monorepo: `interface-package`, `function-package`, and `implementation-package`.

## Contents

- `src/index.ts` — entry point for the program.

## Setup

1. From the monorepo root (or this package), install dependencies:

```bash
npm install
```

If you use a workspace tool (npm workspaces, pnpm, or yarn workspaces), run the workspace install from the repository root.

2. Ensure the local packages are linked via workspaces or `npm link`.

## Build

To build the TypeScript sources:

```bash
npm run build
```

If `build` script is not present, run `tsc -p tsconfig.json`.

## Run

Run the program with node (after build or using ts-node during development):

```bash
node dist/index.js
# or with ts-node
npx ts-node src/index.ts
```

## How it ties packages together

- `main-program` imports interfaces from `interface-package` to type-check communication.
- It uses utility functions from `function-package` and concrete implementations from `implementation-package`.

Example:

```ts
import { MyInterface1 } from "@your-scope/interface-package";
import { someFunction } from "@your-scope/function-package";
import { ConcreteThing } from "@your-scope/implementation-package";

const thing = new ConcreteThing();
someFunction(thing);
```

## Development

Use your editor's TypeScript integration. Add unit tests and run them with `npm test` if configured.

## License

Add project license (e.g., MIT).
