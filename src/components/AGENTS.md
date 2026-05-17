# Components — Agent Instructions

When adding or editing components in this directory:

## File checklist

| File | Required |
|------|----------|
| `ComponentName.tsx` | Yes |
| `index.ts` | Yes — re-export public API |
| `ComponentName.stories.tsx` | Yes |
| `ComponentName.test.tsx` | Yes for interactive components |
| `*Variants.ts` | When component has variant/size props (CVA) |

## Component template

Follow `Button/` and `Input/` as canonical examples:

- Props extend native HTML element attributes where appropriate
- Merge `className` via `cn()` as the last argument
- Use `font-sans`, theme colors, `rounded-md`, `duration-150`, focus-visible rings
- Forward `...props` to the root element
- Set sensible `aria-*` for labels, errors, and invalid state

## Storybook

- Title: `Components/<Name>`
- Include default, variant, and edge-case stories
- Use Tailwind layout classes in `render` (e.g. `className="flex gap-4"`)

## Tests

- Query by role + accessible name, not generic `getByRole("button")` alone
- `cleanup()` runs in `src/test/setup.ts` — no need to duplicate
