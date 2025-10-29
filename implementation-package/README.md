# implementation-package

This package provides concrete implementations of interfaces defined in `interface-package` and composes functions from `function-package`.

## Contents

- `src/index.ts` — exports implementation classes/functions.

## Installation

Local install:

```bash
npm install /path/to/implementation-package
```

Or from registry:

```bash
npm install @your-scope/implementation-package
```

## Usage

Import implementations:

```ts
import { ConcreteThing } from "@your-scope/implementation-package";

const instance = new ConcreteThing();
```

If the implementation depends on interfaces from `interface-package` or functions from `function-package`, make sure to add them as peerDependencies or dependencies in `package.json`.

## Build

This package uses TypeScript. To build:

```bash
npm run build
```

If no `build` script exists, run `tsc -p tsconfig.json`.

## Notes

- Keep interfaces in `interface-package` stable to avoid breaking implementations.
- Use semantic versioning for published packages.

## Contributing

Add tests for new implementations and ensure compatibility with exported interfaces.

## License

Add project license (e.g., MIT).
