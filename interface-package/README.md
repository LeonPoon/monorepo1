# interface-package

This package contains TypeScript interfaces used across the monorepo.

## Contents

- `src/index.ts` — main entry that re-exports public interfaces.
- `src/com/codepowered/npm/toy1/MyInterface1.ts` — example interface `MyInterface1`.

## Installation

This package is intended to be used locally within the monorepo. To install via npm (from package root):

```bash
npm install /path/to/interface-package
```

Or, if published to a registry:

```bash
npm install @your-scope/interface-package
```

## Usage

Import interfaces in TypeScript files:

```ts
import { MyInterface1 } from "@your-scope/interface-package";

const obj: MyInterface1 = {
  // ...fields
};
```

## Build

This package uses TypeScript. To build locally:

```bash
npm run build
```

(If `build` script is not present, run `tsc -p tsconfig.json`.)

## Contributing

Follow the repo conventions. Write unit tests for any added interfaces.

## License

Add the project license here (e.g., MIT).
