# @design-library/core

A React component library with **Tailwind CSS**, design tokens, Storybook, and a publishable build.

## Quick start

```bash
npm install
npm run dev          # Storybook at http://localhost:6006
npm run build        # Library build → dist/
npm test
```

## Project structure

```
src/
├── components/     # UI components (Tailwind utility classes + CVA)
├── styles/         # globals.css — Tailwind + @theme design tokens
├── utils/          # cn() — clsx + tailwind-merge
└── index.ts        # Public API exports
```

## Using in another app

```bash
npm install @design-library/core
```

Import the compiled stylesheet so Tailwind utilities and theme tokens apply:

```tsx
import "@design-library/core/styles.css";
import { Button, Input } from "@design-library/core";

function App() {
  return (
    <>
      <Button variant="primary">Save</Button>
      <Input label="Name" placeholder="Enter your name" />
    </>
  );
}
```

### Using with your own Tailwind app

If your app already uses Tailwind v4, you can copy the `@theme` block from `src/styles/globals.css` into your app’s CSS so tokens like `primary-600` and `neutral-200` stay in sync. Components ship with utility class names baked in.

## Adding a component

1. Create `src/components/MyComponent/` with `MyComponent.tsx` and `index.ts`.
2. Style with Tailwind classes and `cn()`; use `class-variance-authority` for variants.
3. Export from `src/index.ts`.
4. Add `MyComponent.stories.tsx` for Storybook.

## Design tokens

Tokens are defined in `src/styles/globals.css` via Tailwind v4 `@theme` (colors, fonts, radii). They generate utilities such as `bg-primary-600`, `text-neutral-700`, and `border-danger-500`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Storybook |
| `npm run build` | Build JS + compiled `dist/styles.css` |
| `npm run build:storybook` | Static Storybook site |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm test` | Vitest unit tests |
