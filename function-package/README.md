# function-package

This package contains TypeScript functions that implement reusable logic used by other packages in the monorepo.

## Contents

- `src/index.ts` — main entry that exports public functions.

## Installation

For local development, use a workspace link or install from path:

```bash
npm install /path/to/function-package
```

Or if published:

```bash
npm install @your-scope/function-package
```
```

## Usage

Import functions in TypeScript:

```ts
import { someFunction } from "@your-scope/function-package";

const result = someFunction(args);
```

## Build & Test

This package uses TypeScript. To build:

```bash
npm run build
```

Run tests (if present):

```bash
npm test
```

If scripts are not defined, use `tsc -p tsconfig.json` to compile.

## API

Document exported functions in `src/index.ts`.

## Contributing

Follow repo conventions. Add unit tests for new functions.

## License

Add project license (e.g., MIT).
