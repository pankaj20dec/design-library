---
name: design-library-release
description: >-
  Builds, tests, and validates the @design-library/core package before release.
  Use when preparing a release, verifying the library build, or checking that
  dist output and styles are correct.
---

# Design library release check

## Pre-release commands

Run in order:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

## Verify dist/

After `npm run build`, confirm:

| Artifact | Purpose |
|----------|---------|
| `dist/index.js` / `dist/index.cjs` | ESM + CJS bundles |
| `dist/index.d.ts` | Type declarations |
| `dist/styles.css` | Compiled Tailwind (required by consumers) |

## Consumer smoke test

In a consuming app:

```tsx
import "@design-library/core/styles.css";
import { Button, Input } from "@design-library/core";
```

## Storybook static site (optional)

```bash
npm run build:storybook
```

Output: `storybook-static/`

## Publish to npm

Prerequisites: [npm account](https://www.npmjs.com/signup), logged in (`npm login`).

Scoped package `@design-library/core` requires **public** access (configured in `publishConfig`).

```bash
npm login
npm run publish:dry-run   # preview tarball contents
npm run publish:public    # publishes to registry.npmjs.org
```

After publish, consumers install with:

```bash
npm install @design-library/core
```

Bump version before republishing: `npm version patch` (or minor/major).

### Scope ownership

You must own the `@design-library` npm organization, **or** rename the package in `package.json` to your scope, e.g. `@your-npm-username/design-library-core`, then publish.

## Do not

- Commit `dist/` unless the project explicitly versions build output
- Change `peerDependencies` for React without a major version bump
- Remove `sideEffects` for CSS from `package.json`
- Publish without bumping version if the package already exists on npm
