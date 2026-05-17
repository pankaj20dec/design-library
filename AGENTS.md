# @design-library/core — Agent Instructions

React + TypeScript component library with Tailwind CSS v4, CVA variants, Storybook, and tsup builds.

## Stack

- **Components**: React 19, functional components, named exports
- **Styling**: Tailwind v4 utilities in TSX; tokens in `src/styles/globals.css` (`@theme`)
- **Variants**: `class-variance-authority` + `cn()` (`clsx` + `tailwind-merge`)
- **Docs**: Storybook 8 (`npm run dev`)
- **Build**: tsup (JS/types) + Tailwind CLI (`dist/styles.css`)
- **Tests**: Vitest + Testing Library

## Project layout

```
src/
├── components/<Name>/   # Component.tsx, variants (optional), index.ts, *.stories.tsx, *.test.tsx
├── styles/globals.css   # @import "tailwindcss" + @theme tokens
├── utils/cn.ts
└── index.ts             # Public exports only
```

## Conventions

- Export all public APIs from `src/index.ts`
- Use theme colors: `primary-*`, `neutral-*`, `danger-*` (defined in `@theme`)
- No separate `.css` files per component — Tailwind classes only
- Co-locate `buttonVariants.ts` (or similar) when using CVA
- Add Storybook stories with `tags: ["autodocs"]` for every component
- Add unit tests for interactive behavior (click, disabled, a11y roles)
- Do not edit `dist/`, `node_modules/`, or generated output
- Keep changes focused; match existing Button/Input patterns

## Commands

```bash
npm run dev          # Storybook
npm run build        # dist/ bundle + styles.css
npm run typecheck
npm run test
npm run lint
```

## Boundaries

- Do not commit secrets (`.env`)
- Do not remove peer dependency on `react` / `react-dom`
- Consumers must import `@design-library/core/styles.css` for styles to apply
