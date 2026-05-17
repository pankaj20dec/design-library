---
name: add-component
description: >-
  Scaffolds a new React component for @design-library/core with Tailwind, CVA
  variants, Storybook stories, tests, and index exports. Use when adding a
  component, creating UI primitives, or extending the design system.
---

# Add component

## Workflow

1. Create `src/components/<PascalName>/`
2. Implement following `Button/` or `Input/` patterns
3. Export from `src/index.ts`
4. Verify with `npm run typecheck`, `npm run test`, and Storybook (`npm run dev`)

## Files to create

### `ComponentName.tsx`

- Functional component, named export
- Tailwind classes via `cn()`; use `cva()` if variants/sizes exist
- Extend appropriate HTML attribute interface
- Forward `...props` to root element

### `componentVariants.ts` (if variants)

```ts
import { cva } from "class-variance-authority";

export const componentVariants = cva("base classes...", {
  variants: { /* variant, size */ },
  defaultVariants: { /* ... */ },
});
```

### `index.ts`

```ts
export { ComponentName, type ComponentNameProps } from "./ComponentName";
```

### `ComponentName.stories.tsx`

```ts
import type { Meta, StoryObj } from "@storybook/react";
import { ComponentName } from "./ComponentName";

const meta: Meta<typeof ComponentName> = {
  title: "Components/ComponentName",
  component: ComponentName,
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof ComponentName>;

export const Default: Story = { args: { /* ... */ } };
```

### `ComponentName.test.tsx`

- Render + role/name queries
- Cover click handlers and `disabled` when applicable

## Export

Add to `src/index.ts`:

```ts
export { ComponentName, type ComponentNameProps } from "./components/ComponentName";
```

## Checklist

- [ ] Uses theme tokens (`primary-*`, `neutral-*`, `danger-*`)
- [ ] No standalone `.css` file
- [ ] Storybook story with `autodocs`
- [ ] Tests pass
- [ ] Exported from `src/index.ts`
