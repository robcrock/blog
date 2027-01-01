# robcrock.com

Robert Crocker's personal site and blog. The same Next.js app also has lab, craft, and project pages.

## Stack

- Next.js 16.0.10. `pnpm dev` runs `next dev --turbopack`. `pnpm build` runs `next build`.
- React 19.2.3.
- `@mdx-js/mdx` compiles MDX from `content/` on the server. `src/features/content` reads frontmatter and computes `slug`, `url`, and `readingTime`.
- Tailwind CSS `^4.3.5`, CSS-first. `src/app/globals.css` starts with `@import "tailwindcss"` and imports `src/design-system/tokens.css`, which defines tokens with `@theme`. `postcss.config.js` uses `@tailwindcss/postcss`. There is no `tailwind.config` file.
- Storybook 11.0.1. Stories use Component Story Format factories. `.storybook/preview.tsx` calls `definePreview`. Story files call `preview.meta` and `meta.story`. `vitest.config.ts` runs those stories in headless Chromium with Vitest and Playwright.
- vite-plus 1.8.0. `pnpm check` runs `vp check`. `vite.config.ts` sets `check.fmt` and `check.lint` to false, so that command typechecks.
- pnpm 9.13.2, pinned by the `packageManager` field in `package.json`.
- Deployed on Vercel. `src/app/layout.tsx` loads `@vercel/analytics`.

## Scripts

- `pnpm dev` starts the dev server with Turbopack.
- `pnpm build` builds the production site.
- `pnpm lint` runs `eslint .`.
- `pnpm lint:systomic` is a report-only systomic dry run. It is not part of CI.
- `pnpm check` typechecks with vite-plus.
- `pnpm ds:theme` regenerates `src/design-system/tokens.css` and `src/design-system/scale.ts` from `DESIGN.md`.
- `pnpm ds:theme:check` fails when `tokens.css` or `scale.ts` does not match `DESIGN.md`.
- `pnpm ds:validate` checks DESIGN.md tokens, spacing, type, and `*.meta.ts` contracts.
- `pnpm storybook` starts Storybook on port 6006.
- `pnpm exec vitest run` runs the Storybook browser tests. `package.json` has no `test` script.
- Pull requests and pushes to `main` run `.github/workflows/ci.yml`, which runs lint, check, the design-token drift check, build, and the Storybook browser tests.

## Posts

Posts are MDX files in `content/posts/`. Each post requires `title`, `topic`, and `date`. `description` is optional. `published` is optional and defaults to true. Computed fields are `slug`, `url`, and `readingTime`.

Create `content/posts/<slug>.mdx` with that frontmatter. Then run `pnpm dev` or `pnpm build`.

## RSS

`/rss.xml` returns the post feed. `/rss` returns the same document. Both routes call `postFeedResponse` in `src/shared/lib/rss.ts`.

## Theme

The site defaults to light mode. `ThemeProvider` in `src/shared/theme/theme-provider.tsx` sets `defaultTheme` to `light` and sets `enableSystem` to false. The header control `ThemeSwitcher` switches between light and dark and stores that choice. Its accessible name is **Toggle theme**.

## Agent skills

`.cursor/skills/verify-robcrock` launches this site and drives it with Playwright.

Storybook agent skills are in `.agents/skills`.

- `component-docs`
- `write-stories`
- `test-stories`
- `ui-review`
- `storybook-init`
- `storybook-setup`
- `storybook-upgrade`

`AGENTS.md` points an agent at `component-docs` and `write-stories` before a change to how the UI looks, and at `ui-review` after that change.
