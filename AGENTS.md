# AGENTS.md

## Commands

```sh
pnpm dev          # Vite dev server
pnpm build        # tsc -b (app + node refs) then vite build
pnpm lint         # ESLint flat config
pnpm format       # Prettier (ts/tsx only)
pnpm typecheck    # tsc --noEmit
```

`build` runs `tsc -b` first (TypeScript project references: `tsconfig.app.json` + `tsconfig.node.json`), then `vite build`. Use `typecheck` when you only need type validation.

## Stack

- **React 19** + **Vite 8** + **Tailwind CSS v4** (CSS-first, no `tailwind.config.js`)
- **shadcn/ui v4** ("base-rhea" style) — uses `@base-ui/react` primitives, **not** Radix UI
- **TypeScript ~6** (pre-release) with `erasableSyntaxOnly: true` — enums, namespaces, and parameter properties are disallowed
- Path alias: `@/` → `./src/`

## Key conventions

- **No semicolons** (`semi: false`), **double quotes**, 2-space indent, trailing commas in ES5 mode
- Tailwind class sorting via `prettier-plugin-tailwindcss` (runs on `pnpm format`); `cn()` and `cva()` function calls are also sorted
- `cn()` helper in `src/lib/utils.ts` — always use this for merging class names
- Theme provider at `src/components/theme-provider.tsx` is custom-built (not `next-themes`); toggles via `d` key or button

## Architecture

- **Single-page app** — no router installed (no React Router, TanStack Router)
- **No tests configured** — no vitest, jest, or any test framework
- **Part of a monorepo**: `../backend/` is a Laravel PHP project
- TypeScript project references split `tsconfig.app.json` (browser, JSX) from `tsconfig.node.json` (vite.config.ts only)

## shadcn/ui

Add components via `npx shadcn@latest add <component>`. Components land in `src/components/ui/`. The `components.json` config maps aliases: `@/components`, `@/components/ui`, `@/lib`, `@/hooks`.
