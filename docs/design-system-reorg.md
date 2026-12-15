# Design system reorg

Proposal only. No code moves in the PR that adds this file.

The system is three places today: tokens in `src/app/globals.css`, primitives in `src/shared/components`, and the public docs in `src/features/design-system`. The target is one library at `src/design-system/` (tokens, `cn`, primitives). The docs app and the rest of the site import from it. The docs app does not move into that folder.

## 1. Inventory

### Tokens and global CSS — `src/app/globals.css`

Tailwind v4 entry. `src/app/layout.tsx` imports it. `.storybook/preview.tsx` imports it. `postcss.config.js` runs `@tailwindcss/postcss`. There is no `tailwind.config`.

| Lines | What | Role |
| --- | --- | --- |
| `@import "tailwindcss"` | Tailwind entry | Stays. This file remains the CSS entry. |
| `@custom-variant dark` | `dark:` matches `.dark` and descendants | Stays. App variant, not a token value. |
| `@theme inline` | `--color-*` as `hsl(var(--token))` | Token source. Moves. Runtime dark mode depends on `inline`. |
| `@theme` | `--font-sans`, `--font-mono`, `--tracking-tightest`, `--tracking-tighter`, `--text-display` (84px / line-height 1), `--radius-lg/md/sm`, `--shadow-subtle`, `--animate-fade-in-up` and `@keyframes fade-in-up` | Token source. Moves. Fonts reference `--font-geist-sans` and `--font-geist-mono`, which `src/app/layout.tsx` sets with `geist` and `.storybook/fonts.css` sets for Storybook. |
| `html { --color-playground-* }` | Craft playground palette, including hex | Not site tokens. Stays. Comment in the file: Tailwind rewrites `hsl()` to hex inside `@theme`, which shifts the 1px grid dots. |
| `@layer base` border-color reset | v4 preflight compatibility | Stays. App base. |
| `@keyframes popoverIn` | Scale 0.95 → 1 | Stays. Used by `src/features/craft/playgrounds/popover-playground.tsx` and `src/features/lab/exhibits/popover-origin-exhibit.tsx`, not by a token. |
| `pre` / `code` | Inline code and block chrome | Stays. App content CSS. |
| `@layer base` `:root` and `.dark` | HSL channels for every semantic color, `--radius: 0.25rem`, `--ease-out-quart` | Token source. Moves. Must stay inside `@layer base`. |
| `@layer base` on `*`, `html`, `body`, `button` | `border-border`, `bg-background`, `text-foreground`, cursor, smooth scroll | Stays. Uses the tokens. |
| `.post-header` | Post width | Stays. |
| rehype-pretty-code and `.lab-code` Shiki rules | Hex and gray for code blocks | Stays. Named exception in the design-system skill. |
| `::view-transition-*` | Uses `var(--ease-out-quart)` | Stays. App motion. |

### Primitives — `src/shared/components`

outtrue `primitives` is this folder (`eslint.config.mjs`). Six components. No `index.ts`.

| File | Role |
| --- | --- |
| `button.tsx` | `cva` variants `default`, `destructive`, `outline`, `secondary`, `ghost`, `link` and sizes `default`, `sm`, `lg`, `icon`. Product actions. |
| `button.stories.tsx` | Storybook states for Button. |
| `card.tsx` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`. `interaction`: `none`, `hover`, `hoverShadow`. |
| `card.stories.tsx` | Assembles every Card part. Footer uses two raw `<button>` elements. Stories are ignored by the outtrue block. |
| `aspect-ratio.tsx` | `relative w-full` div, default ratio 16/9. Imported by `src/features/posts/post-image.tsx` only. |
| `avatar.tsx` | Base UI avatar. Imported by `avatar.stories.tsx` only. |
| `avatar.stories.tsx` | Avatar stories, including `h-[120px] w-[120px]`. |
| `skeleton.tsx` | Pulse placeholder. No importer. |
| `tooltip.tsx` | Base UI tooltip. No importer. Also exports `BaseTooltip`. |

Each primitive imports `cn` from `@/shared/lib/utils`.

Product imports of `@/shared/components`:

- Button: `src/shared/layout/header.tsx`, `src/shared/layout/footer.tsx`, `src/shared/theme/theme-switcher.tsx`, `src/features/home/sections/hero-section.tsx`, `src/features/posts/transformer-copy-button.tsx`, `src/features/design-system/button-specimen.tsx`, `src/features/design-system/motion.tsx`
- Card: `src/features/home/sections/craft-section.tsx`, `src/features/craft/pages/craft-list-page.tsx`, `src/features/projects/project-card.tsx`, `src/features/design-system/card-specimen.tsx`
- AspectRatio: `src/features/posts/post-image.tsx`

### Class joiner — `src/shared/lib/utils.ts`

`cn` is `twMerge(clsx(...))`. The same file exports `range`, `clamp`, `normalize`, `clampedNormalize`, `getDistanceBetweenPoints`, `lerp`, and `perlin2D`. `src/features/home/components/interactive-dot-grid.tsx` imports the math and the noise. Only `cn` is design-system code.

`cn` importers besides the primitives:

- `src/shared/brand/logo.tsx`, `src/shared/layout/container.tsx`, `src/shared/layout/section.tsx`
- `src/features/design-system/color-palette.tsx`, `typography.tsx`, `spacing-and-layout.tsx`, `radius-and-shadow.tsx`, `motion.tsx`, `design-system-nav.tsx`, `design-system-outline.tsx`
- `src/features/craft/playground/playground.tsx`, `playground-canvas.tsx`, `playground-code.tsx`, `playground-controls.tsx`, and `controls/button-control.tsx`, `range-control.tsx`, `dual-range-control.tsx`, `select-control.tsx`
- `src/features/craft/playgrounds/popover-playground.tsx`, `transform-playground.tsx`

### Docs app — `src/features/design-system`

Documents the system. Imports site modules, so it is a consumer, not the library. Primitives do not live here (`AGENTS.md`).

| File | Role |
| --- | --- |
| `catalog.ts` | Page list for `/design-system`, `/foundations`, `/components`, `/patterns`. Metadata via `pageAlternates` from `@/shared/lib/page-alternates`. |
| `design-system-document.tsx` | Renders the section specimens for one catalog page. |
| `design-system-nav.tsx` | Docs nav. |
| `design-system-outline.tsx` | In-page outline. |
| `logo-specimen.tsx` | Renders `Logo` from `@/shared/brand/logo`. |
| `color-palette.tsx` | Swatches and contrast. |
| `typography.tsx` | Type specimen. |
| `spacing-and-layout.tsx` | Spacing, widths, breakpoints, gutters. |
| `radius-and-shadow.tsx` | Radius and shadow tiles. |
| `motion.tsx` | `--ease-out-quart` and fade-in-up, with a Button replay. |
| `button-specimen.tsx` | Every Button variant and size. |
| `card-specimen.tsx` | Every Card interaction. |
| `content.tsx` | Article specimen. Uses `@/mdx-components` and the compiled `content/design-system/code-sample.mdx` JSON. |
| `usage-notes.tsx` | Color, type, button, and card usage copy. |
| `tokens.ts` | Color groups, font families, sizes, tracking, weights, button variant and size names, card interactions, motion tokens. |
| `color-channels.ts` | Committed light and dark HSL channels. Mirror of `:root` and `.dark`. |
| `spacing-tokens.ts` | Spacing scale, widths, gutters, header spacers. |
| `contrast.ts` | Pairs the site paints, and the ratio math. |
| `extract-block.ts` | Pulls a `{...}` block out of CSS for the drift tests. |
| `export.ts` | `buildDesignSystemTokens` and `buildLlmsTxt`. Reads the TS mirrors and `SITE_URL` from `@/shared/lib/constants`. Does not read CSS. |
| `color-tokens.test.ts` | `:root`, `.dark`, and `@theme inline` in `src/app/globals.css` match `tokens.ts`. |
| `contrast.test.ts` | `color-channels.ts` matches `globals.css`. |
| `type-tokens.test.ts` | Display size, tracking, and Geist families match `globals.css`. |
| `effect-tokens.test.ts` | Radius, shadow, easing, and fade-in-up match `globals.css`. |
| `spacing-tokens.test.ts` | Spacing matches Tailwind `theme.css` plus `globals.css`, and width classes match `src/app/layout.tsx`, `src/shared/layout/header.tsx`, `src/shared/layout/container.tsx`, `src/app/design-system/layout.tsx`, and the post and craft detail pages. |
| `component-tokens.test.ts` | Button variants and sizes match `src/shared/components/button.tsx`. Card interactions match `card.tsx`. |
| `export.test.ts` | `tokens.json` and `llms.txt` shapes. No CSS path. |
| `*.stories.tsx` | One story file per specimen, plus document, nav, and outline. |

Routes that render this feature, and stay routes:

- `src/app/design-system/page.tsx`, `foundations/page.tsx`, `components/page.tsx`, `patterns/page.tsx`
- `src/app/design-system/layout.tsx` — nav, outline, `Container`
- `src/app/design-system/tokens.json/route.ts` — `buildDesignSystemTokens`
- `src/app/llms.txt/route.ts` — `buildLlmsTxt`
- `src/app/sitemap.ts` — `designSystemPages`

`content/design-system/code-sample.mdx` is the code-block sample. `contentlayer.config.ts` registers it as `DesignSystemSample` (`filePathPattern: "design-system/**/*.mdx"`). `src/mdx-components.tsx` stays at that path. The file says Next.js and contentlayer2 require it there. It imports posts and craft playgrounds, so it cannot move into the library.

### Site chrome that consumes the system

Not primitives. They stay in `src/shared`.

| Path | Role |
| --- | --- |
| `src/shared/brand/logo.tsx` and `logo.stories.tsx` | Site mark. `LogoSpecimen` wraps it. |
| `src/shared/layout/header.tsx`, `footer.tsx`, stories | Chrome. Both use Button. |
| `src/shared/layout/container.tsx` | `mx-auto max-w-7xl`. |
| `src/shared/layout/section.tsx` | No importer. `backgroundColor` values use `bg-brand-blue-medium`, `bg-brand-blue-dark`, and `bg-brand-purple`, which `globals.css` does not define. |
| `src/shared/theme/theme-provider.tsx` | `next-themes`, `attribute="class"`. The `.dark` class the tokens respond to. |
| `src/shared/theme/theme-switcher.tsx` and its story | The only theme toggle. Uses Button. |
| `src/shared/lib/social-icons.tsx` | LinkedIn, GitHub, X, email. Site icons, not a primitive set. |
| `src/shared/lib/constants.ts`, `page-alternates.ts`, `rss.ts`, `pretty-code-options.ts`, `shiki-themes.ts` | Site data and content tooling. |

No `src/hooks` and no `src/shared/icons`. `config/components.json` aliases `@/hooks`, `@/components`, `@/components/ui`, and `@/lib/utils`. None of those paths exist. `tailwind.css` in that file is `src/app/globals.css`. Nothing in `package.json` runs the shadcn CLI.

### Storybook, tests, lint

| Path | Role |
| --- | --- |
| `.storybook/main.ts` | `stories: ["../src/**/*.stories.@(ts|tsx|mdx)"]`. Alias `@` → `src`. |
| `.storybook/preview.tsx` | Imports `../src/app/globals.css` and `ThemeProvider`. |
| `.storybook/fonts.css` | Defines `--font-geist-sans` and `--font-geist-mono` for Storybook. |
| `vitest.config.ts` | Storybook browser project via `.storybook`. Unit project: alias `@` → `src`, include `src/**/*.test.ts`. |
| `tsconfig.json` | `"@/*": ["./src/*"]`. Excludes stories and `.storybook`. |
| `vite.config.ts` | `vp check` with `check.fmt` and `check.lint` false, so `pnpm check` typechecks. Lint config is not here. |
| `eslint.config.mjs` | outtrue 0.7.0 as plugin `design-system`. `primitives: "src/shared/components"`. `outtrue.configs.base.rules` plus `design-system/no-raw-values: "error"`. Ignores `**/*.stories.tsx` and `src/features/lab/generated/**`. `no-raw-values` off for `src/features/lab/exhibits/**`. |
| `.oxlintrc.json` | systomic 0.5.0 dry run. Every enabled rule is `warn`. `settings.systomic.stylesheets` is `["src/app/globals.css"]`. `ignorePatterns` is `src/features/lab/generated/**`. `systomic/no-hardcoded-values` off for `src/features/lab/exhibits/**`. Oxlint categories are off, so this file does not run outtrue. |
| `stylelint.config.mjs` | Extends `systomic/configs/stylelint.mjs`. `focus-visible` and `origin-aware-scale` at warning. |
| `scripts/lint-systomic.mjs` | Runs the oxlint 1.94 binary that vite-plus 1.8 ships, with `-c .oxlintrc.json src`. `package.json` overrides `oxlint` to `1.94.0` because a newer oxlint cannot load this vite-plus. |
| `package.json` `lint:systomic` | That script, then `stylelint --config stylelint.config.mjs "src/**/*.css"`. |
| `AGENTS.md` | Says `pnpm lint:systomic` is report-only and not in CI. `.github/workflows/ci.yml` runs `pnpm lint`, contentlayer, `pnpm check`, `pnpm build`, `pnpm exec vitest run`. It does not run `lint:systomic`. |
| `biome.json` | No lint rules. |
| `.agents/skills/design-system/SKILL.md` and `.claude/skills/design-system/SKILL.md` | Same skill, two copies. Paths for primitives, tokens, and `cn`. |

`src/COMPONENTS.md` is the component index. outtrue's `index-in-sync` rule (not enabled; it is outside `base`) looks for `src/design-system/INDEX.md`. This repo does not have that file.

## 2. Target tree

```
src/design-system/
  tokens.css       # @theme inline, @theme, and the :root / .dark channels
  cn.ts            # cn only
  components/      # button, card, avatar, skeleton, tooltip, aspect-ratio, and their stories
src/app/globals.css          # Tailwind entry. @import the tokens file. App CSS stays.
src/features/design-system/  # docs app, unchanged path
src/shared/                  # site chrome and the math that remains in utils.ts
```

`@/design-system` is the library. `@/features/design-system` is the docs app. `/design-system` is the route. Those three stay distinct. Putting the docs app inside `src/design-system/` would make the lowest layer import `Logo`, `pageAlternates`, `SITE_URL`, `@/mdx-components`, and contentlayer output. That is the wrong direction. `AGENTS.md` already says primitives do not live in the docs feature. The inverse holds too.

No public `index.ts`. Call sites import the file, which is what they do now. `src/COMPONENTS.md` stays the index. A barrel is a second API, and outtrue is not asking for `index.ts`.

No new `tsconfig` path. `"@/*": ["./src/*"]` already resolves `@/design-system/components/button`. Storybook and the vitest unit project alias `@` to `src` the same way. A dedicated `@/design-system` alias would fight that mapping.

### Tokens move out of `globals.css`

Tailwind v4.3 (`tailwindcss` `^4.3.5`) processes `@theme` and `@theme inline` in a CSS file that the entry imports. `globals.css` becomes:

```css
@import "tailwindcss";
@import "../design-system/tokens.css";
```

The import is a CSS `@import` from the entry, directly after `@import "tailwindcss"`, before other rules. A TS `import "./tokens.css"` from a component is a different pipeline and is not how these tokens register.

`tokens.css` contains only:

- the `@theme inline` color map
- the `@theme` block (fonts, tracking, display, radius steps, shadow, fade-in-up)
- `@layer base { :root { ... } .dark { ... } }` with the HSL channels, `--radius`, and `--ease-out-quart`

Keep the channels in `@layer base`. Unlayered custom properties beat layered ones and would change the cascade against utilities.

`globals.css` keeps a comment at the import: token source is `src/design-system/tokens.css`. Do not add tokens below the import.

Playground colors stay on `html` in `globals.css`, outside `@theme`. Rehype, Shiki, `popoverIn`, base element styles, and view transitions stay in `globals.css`.

`known-tokens` is not enabled (it is outside `outtrue.configs.base`). Its default theme file is `src/app/globals.css`, and it follows relative imports. The `@import` keeps that path valid if the rule is turned on later.

## 3. Move map

### Moves

| Old | New |
| --- | --- |
| `cn` in `src/shared/lib/utils.ts` | `src/design-system/cn.ts` |
| `@theme inline`, `@theme`, and the `:root` / `.dark` block in `src/app/globals.css` | `src/design-system/tokens.css` |
| `src/shared/components/button.tsx` | `src/design-system/components/button.tsx` |
| `src/shared/components/button.stories.tsx` | `src/design-system/components/button.stories.tsx` |
| `src/shared/components/card.tsx` | `src/design-system/components/card.tsx` |
| `src/shared/components/card.stories.tsx` | `src/design-system/components/card.stories.tsx` |
| `src/shared/components/avatar.tsx` | `src/design-system/components/avatar.tsx` |
| `src/shared/components/avatar.stories.tsx` | `src/design-system/components/avatar.stories.tsx` |
| `src/shared/components/skeleton.tsx` | `src/design-system/components/skeleton.tsx` |
| `src/shared/components/tooltip.tsx` | `src/design-system/components/tooltip.tsx` |
| `src/shared/components/aspect-ratio.tsx` | `src/design-system/components/aspect-ratio.tsx` |

`src/shared/components/` is empty after that and goes away. Skeleton and Tooltip move with the folder even though nothing imports them. Leaving them in `src/shared` would split the primitive set outtrue treats as one folder.

### Import rewrites, same files

`@/shared/components/button` → `@/design-system/components/button` in the seven Button importers in section 1.

`@/shared/components/card` → `@/design-system/components/card` in the four Card importers.

`@/shared/components/aspect-ratio` → `@/design-system/components/aspect-ratio` in `src/features/posts/post-image.tsx`.

`cn` from `@/shared/lib/utils` → `@/design-system/cn` in every `cn` importer in section 1. `interactive-dot-grid.tsx` keeps importing math from `@/shared/lib/utils`.

Primitive files import `cn` from `@/design-system/cn`, not from `utils.ts`.

### Drift tests, same files, new read path

These stay in `src/features/design-system/` and read `src/design-system/tokens.css` instead of `src/app/globals.css`:

- `color-tokens.test.ts` (`../../app/globals.css`)
- `contrast.test.ts` (`../../app/globals.css`)
- `type-tokens.test.ts` (`../../app/globals.css`)
- `effect-tokens.test.ts` (`../../app/globals.css`)
- `spacing-tokens.test.ts` (`read("src/app/globals.css")`)

Each of those tests also asserts `src/app/globals.css` contains `@import "../design-system/tokens.css"` and that the moved blocks are gone from `globals.css`. `spacing-tokens.test.ts` still reads layout files for `max-w-*` and `px-4`. Those paths do not change.

`component-tokens.test.ts` reads `../../design-system/components/button.tsx` and `card.tsx` instead of `../../shared/components/`.

`export.ts` and `export.test.ts` do not change. They read the TS mirrors (`color-channels.ts`, `tokens.ts`, `spacing-tokens.ts`, `usage-notes.tsx`, `catalog.ts`), not the CSS file.

### Stays

Everything else in section 1 stays on its current path. That includes the docs feature, the app routes, `content/design-system/code-sample.mdx`, `src/mdx-components.tsx`, site chrome, `.storybook/*`, and the rest of `globals.css`.

## 4. What has to change with the moves

### Alias and `tsconfig`

No path change. `@/*` → `./src/*` in `tsconfig.json`. The same alias is hardcoded in `.storybook/main.ts` (`viteFinal`) and in the `unit` project of `vitest.config.ts`. Do not add a second alias.

### ESLint / outtrue — `eslint.config.mjs`

`settings["design-system"].primitives` becomes `"src/design-system/components"`.

outtrue 0.7's default primitives folder is `src/design-system` (the folder itself). `layout-only-classname`'s own default is `src/design-system/components`. Set the folder explicitly to the `components` subfolder so `cn.ts` and `tokens.css` are not treated as primitives. A missing folder is a lint error, so the setting changes in the same PR as the `git mv`.

`one-way-imports` today uses the default layers: the primitives folder, then `src/components`, then `src/app`. This repo has no `src/components`. `src/shared` and `src/features` are not layers, so the rule does not enforce "shared does not import features." Set the layers when the primitives move, lowest first:

```js
"design-system/one-way-imports": ["error", {
  layers: [
    "src/design-system",
    "src/shared",
    "src/features",
    "src/app",
  ],
}]
```

A file may import from a lower layer, not a higher one. Checked against the tree today: `src/shared` does not import `src/features` or `src/app`. `src/features` does not import `src/app`. `src/features/design-system/content.tsx` and `src/features/posts/mdx-content.tsx` import `@/mdx-components`, which is `src/mdx-components.tsx` and sits outside these layers, so that import stays legal.

`no-raw-values` scopes do not change. Still `**/*.{js,jsx,ts,tsx}`, still ignoring `**/*.stories.tsx` and `src/features/lab/generated/**`, still off for `src/features/lab/exhibits/**`. The rule reads classes in TS and TSX. It does not lint `tokens.css`. Hex in the rehype, Shiki, and playground blocks stays in `globals.css`, outside the primitive folder.

`layout-only-classname` follows the `primitives` setting. Call sites that only place a Button or Card keep working. Do not turn on `recommended` in these PRs. `wrapped-libraries` (not in `base`) would forbid `@base-ui/react` outside the primitive folder. Avatar and Tooltip are the only importers, and they move with the folder. Leave that rule off.

### `.oxlintrc.json` and Stylelint (systomic)

This is a report-only dry run. It is not outtrue, and it is not `vite.config.ts`. vite-plus documents putting Oxlint config in the `lint` block and not in `.oxlintrc.json`. This repo does the opposite on purpose: `check.lint` is false, and `scripts/lint-systomic.mjs` passes `-c .oxlintrc.json` to the oxlint 1.94 binary inside vite-plus. Do not merge the dry run into `vite.config.ts`. That would change what `pnpm check` does and drop the 1.94 pin (`pnpm.overrides.oxlint` is `1.94.0`).

When tokens move, add `src/design-system/tokens.css` to `settings.systomic.stylesheets` and keep `src/app/globals.css`. Playground, rehype, and base styles still live there. The oxlint arguments stay `-c .oxlintrc.json src`. `src/design-system` is already under `src`. `ignorePatterns` and the lab-exhibit override do not change.

`stylelint.config.mjs` does not name files. `package.json` already lints `src/**/*.css`, so `tokens.css` is included with no glob edit. The two rules are warnings (`focus-visible`, `origin-aware-scale`). The token file has neither a focus style nor a popover scale. `popoverIn` stays in `globals.css`.

`pnpm lint:systomic` stays report-only and stays out of `.github/workflows/ci.yml`. Each implementation PR still runs it and keeps a zero exit.

### Storybook and Vitest

`.storybook/main.ts` `stories` glob is `../src/**/*.stories.@(ts|tsx|mdx)`. Stories that move under `src/design-system/components/` still match. Do not narrow the glob.

`.storybook/preview.tsx` keeps importing `../src/app/globals.css`. The token `@import` loads through that entry. `.storybook/fonts.css` stays, because `@theme` still references those two font variables.

`vitest.config.ts` does not change. The Storybook project uses `.storybook`. The unit include `src/**/*.test.ts` already covers the drift tests, which stay in `src/features/design-system/`.

### Drift tests and `export.ts`

Path edits in section 3. `export.ts` stays. The TS mirrors (`color-channels.ts`, `tokens.ts`, `spacing-tokens.ts`) stay in the docs feature. They are the projection `/design-system` and `tokens.json` render. The CSS file is the source the tests check them against. Moving the mirrors into `src/design-system/` would pull usage prose, contrast pairs, and `SITE_URL` into the library.

### Docs that name paths

Update in the PR that makes the path true:

- `AGENTS.md` — token file, primitives folder, one-way layers
- `.agents/skills/design-system/SKILL.md` and `.claude/skills/design-system/SKILL.md` — same edit in both. The skill says to edit both. Class joiner, primitive paths, "no hex in `src/shared`" becomes the primitive folder, lint `primitives` path.
- `src/COMPONENTS.md` — `@/shared/components/button`, `card`, and `aspect-ratio`
- `README.md` — the Tailwind bullet that says `globals.css` defines tokens with `@theme`
- `config/components.json` — `tailwind.css` to `src/design-system/tokens.css` so a later shadcn write does not append channels next to the import. The aliases in that file are already wrong. Do not invent real aliases for them in this reorg.

`biome.json`, `postcss.config.js`, and `contentlayer.config.ts` do not change.

## 5. Options rejected

**pnpm workspace package** (`packages/design-system`, its own `package.json`). There is no `pnpm-workspace.yaml`. The only package is `project-blog`. Nothing else consumes the system. `@theme` still has to be CSS-imported from `src/app/globals.css`, so a package does not get its own Tailwind build. outtrue resolves `primitives` from the nearest `package.json`. A nested package would split that. Storybook, contentlayer, and `@/` assume one project. CI is one job.

**Leave the token blocks in `globals.css` and add a comment.** That is the fallback if the `@import` changes dark mode or the playground dots. It is not the target. The blocks are the token source, and Tailwind v4.3 accepts them in an imported file. A comment does not give the system one home.

**Move the docs app into `src/design-system/`.** The docs feature imports site modules (section 1). As the lowest layer it cannot do that. The route files in `src/app/design-system/` would then import the library for specimens and also import the library for pages. Two jobs, one folder.

**Move `src/shared` wholesale.** Header, footer, container, logo, theme, RSS, and Perlin noise are the site. The library would depend on `next-themes`, contentlayer, and site constants, or the site chrome would sit under a design-system path it does not belong to.

**Move all of `utils.ts`.** `perlin2D` and `clampedNormalize` are not the class joiner. The hero imports them. `cn` is the piece primitives need.

**Move `src/mdx-components.tsx`.** Next and contentlayer2 require that path. The file imports craft playgrounds and post components.

**New import alias, or an `index.ts` as the only import path.** `@/*` already covers the folder. Per-file imports match `COMPONENTS.md` and the current call sites.

**Put systomic in `vite.config.ts` `lint` and delete `.oxlintrc.json`.** vite-plus prefers that, and this repo already declined it. `pnpm check` is a typecheck. The dry run is warn-only, pinned to oxlint 1.94, and not in CI. The reorg should not change that contract.

## 6. PR sequence

Each PR targets `main`, keeps `pnpm lint`, `pnpm check`, `pnpm build`, and `pnpm exec vitest run` green, and runs `pnpm lint:systomic` expecting exit 0. No PR enables systomic in CI. No PR turns on outtrue rules outside `base` plus `no-raw-values`.

### PR 1 — `cn`

Add `src/design-system/cn.ts` and point every `cn` import at it. Delete `cn` from `src/shared/lib/utils.ts`. Do not re-export it. One import path.

Update the class-joiner line in both `SKILL.md` copies.

Verifies: typecheck sees the new module. Lint still passes with today's layers (`src/design-system` is not a higher layer, so `src/shared/components` may import it). Unit tests and Storybook browser tests still render. `utils.ts` still exports the math the hero imports.

### PR 2 — `tokens.css`

Move the three token regions into `src/design-system/tokens.css`. `globals.css` imports it and keeps the pointer comment. Update the five CSS drift tests as in section 3. Add `src/design-system/tokens.css` to `.oxlintrc.json` `stylesheets`. Update `AGENTS.md`, both skills, `README.md`, and `config/components.json` `tailwind.css`.

Verifies: the drift tests match the new file and fail if a token block is left in `globals.css` or the import is missing. `pnpm build` still emits `bg-background`, `text-link`, `shadow-subtle`, `text-display`, and `ease-(--ease-out-quart)`. Storybook stories for color, type, radius, shadow, motion, button, and card still render, because preview loads `globals.css`. `lint:systomic` still exits 0. Dark mode still swaps channels: the color-palette stories and `contrast.test.ts` cover the committed pairs.

### PR 3 — primitives

`git mv` the nine files in section 3. Point product imports at `@/design-system/components/*`. Set `primitives` to `src/design-system/components`. Set the `one-way-imports` layers from section 4. Update `component-tokens.test.ts`, `src/COMPONENTS.md`, `AGENTS.md`, and both skills.

Verifies: `pnpm lint` passes, including the new layers. A primitive file does not import `src/shared`, `src/features`, or `src/app`. `component-tokens.test.ts` matches Button and Card at the new paths. Storybook browser tests still run `button.stories.tsx`, `card.stories.tsx`, and `avatar.stories.tsx` through the existing glob. `pnpm build` typechecks every rewritten import.

After PR 3 the empty `src/shared/components/` directory is gone. That is the end of the reorg.

## 7. Risks and open questions

### Risks

- Splitting `@theme inline` from the `:root` / `.dark` channels, or lifting those channels out of `@layer base`, breaks dark mode or the utility cascade. PR 2 moves them together and keeps the layer.
- Putting playground `hsl()` inside `@theme` rewrites those colors to hex. The file comment says that shifts the 1px dots. Playground colors stay in `globals.css`.
- A partial extract leaves the same token in both files. The drift tests assert the blocks are absent from `globals.css`.
- Setting `primitives` to `src/design-system` instead of `src/design-system/components` treats `cn.ts` as a primitive. Use the subfolder.
- Turning on `one-way-imports` layers before `cn` lives in `src/design-system` makes every primitive import of `@/shared/lib/utils` fail. PR 1 lands first. PR 3 sets the layers only after primitives import `@/design-system/cn`.
- Stylelint starts seeing `tokens.css` because the script globs `src/**/*.css`. The moved blocks should not trip `focus-visible` or `origin-aware-scale`. If they do, PR 2 adjusts the config. It does not move `popoverIn`.
- systomic only learns the token file if `stylesheets` lists it or it follows the CSS import. PR 2 lists it. `globals.css` stays on the list.
- `src/design-system`, `src/features/design-system`, and the `/design-system` route share a name. Imports stay `@/design-system/...` for the library and `@/features/design-system/...` for the docs. The URL does not change.

### Open questions

1. Keep the docs feature at `src/features/design-system`, or rename it (for example `src/features/design-system-docs`) so it cannot be confused with `src/design-system`? Recommendation: keep the path. The import prefixes already differ, and a rename touches catalog stories, contentlayer, and every docs import for no boundary change.
2. Add `src/design-system/index.ts` later if call sites get noisy? Recommendation: no, until something other than this app imports the system.
3. Delete `skeleton.tsx`, `tooltip.tsx`, and `section.tsx` instead of moving the first two? They have no product importer, and `Section` points at brand colors the theme does not define. Recommendation: not in this reorg. Skeleton and Tooltip are part of the primitive folder, so they move. `Section` stays put.
4. Delete `config/components.json`? Its aliases do not match the repo. Recommendation: retarget `tailwind.css` in PR 2 and leave the rest until someone decides the shadcn CLI is still in use.
5. Promote `pnpm lint:systomic` into CI? Recommendation: no. The dry run is warn-only by design. The reorg should not be the PR that makes it blocking.
6. Move `--color-playground-*` into a craft CSS file later? Recommendation: a separate change. Those tokens are craft-only and must stay outside `@theme`.
