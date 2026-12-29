---
name: design-system
description: How robcrock.com UI is structured, its conventions, and its rules. Use when building or changing any UI, component, layout, or style in this repo.
---

# Design system

Read `src/COMPONENTS.md` before you add a component or decide one does not exist.

## Structure

Route files in `src/app` render modules from `src/features/home`, `src/features/posts`, `src/features/craft`, `src/features/lab`, and `src/features/projects`. Primitives live in `src/design-system/components`. Site chrome is in `src/shared/layout`, `src/shared/brand`, and `src/shared/theme`.

A file imports only from its own layer or a lower one. Layers, lowest first: `src/design-system`, `src/shared`, `src/features`, `src/app`.

`SandboxFrame` stays in `src/features/lab`. `src/app/projects/[slug]/page.tsx` imports it. `MDXContent` stays in `src/features/posts`. `src/features/craft/pages/craft-detail-page.tsx` imports it.

These files have no importer in `src/app` or `src/features`.

- `src/design-system/components/avatar.tsx` is imported by `src/design-system/components/avatar.stories.tsx` only.
- `src/design-system/components/skeleton.tsx` has no importer.
- `src/design-system/components/tooltip.tsx` has no importer.
- `src/shared/layout/section.tsx` has no importer.

## Conventions

Component files are kebab-case. Exports are PascalCase.

`Container`, `Header`, `Footer`, `Logo`, `PostImage`, and `TransformerCopyButton` are default exports. `Button`, `Card`, `AspectRatio`, `ThemeProvider`, and `ThemeSwitcher` are named exports. `src/features/home/index.ts` exports `HeroSection`, `LabSection`, `CraftSection`, and `ProjectSection`. The function in `src/features/home/sections/project-section.tsx` is named `ProjectsSection`.

`Button` in `src/design-system/components/button.tsx` types `variant` and `size` with `cva`. `variant` is `default`, `destructive`, `outline`, `secondary`, `ghost`, or `link`. `size` is `default`, `sm`, `lg`, `icon`, or `icon-lg`. `icon` is 36×36px with a 20px icon. `icon-lg` is 40×40px with a 24px icon. Add a variant in that file.

`className` is merged with `cn` from `@/design-system/cn`. On `Button`, color, height, padding, and shadow come from `variant` and `size`. Call sites also pass `className` for placement. `TransformerCopyButton` passes `absolute top-3 right-4 group`. `Card` `interaction` is `none`, `hover`, or `hoverShadow`. Craft cards use `hover`. Project cards use `hoverShadow` and pass `group/card` for placement.

Color tokens are HSL channels on `:root` and `.dark` in `src/design-system/tokens.css`. `@theme inline` maps them to Tailwind colors `background`, `foreground`, `primary`, `primary-foreground`, `link`, `destructive`, `muted`, `muted-foreground`, `card`, `border`, and `ring`. `--radius` is `0.25rem`. `--radius-lg`, `--radius-md`, and `--radius-sm` derive from it. `src/app/layout.tsx` sets `GeistSans` and `GeistMono` on `<html>`, which expose `--font-geist-sans` and `--font-geist-mono`. This file does not define a numbered gray scale. Spacing for padding, margin, gap, and space is `0` (reset) plus `1 2 3 4 6 8 12 16 20`, defined in `src/design-system/spacing.ts`. Tailwind's default spacing utilities still compile. Width, height, size, inset, and content widths stay off that list. Type roles live in the `@theme` block: `text-display`, `text-title`, `text-heading`, `text-subheading`, `text-lead`, `text-body`, `text-ui`, and `text-label`. Each role carries its size, line height, and tracking. Weights are `font-normal`, `font-medium`, and `font-bold`. `text-display` is for the home hero name only. Tailwind's default `text-*` sizes still compile.

`Card` exports `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter` from `src/design-system/components/card.tsx`. Pages import `Card` and pass children. `src/design-system/components/card.stories.tsx` assembles every part. The story footer uses two raw `<button>` elements. A new action uses `Button`.

```tsx
<Card className="w-[380px]">
  <CardHeader>
    <CardTitle>Notifications</CardTitle>
    <CardDescription>You have 3 unread messages.</CardDescription>
  </CardHeader>
  <CardContent>
    <p className="text-muted-foreground text-sm">
      Stay up to date with your latest notifications and updates from your
      team.
    </p>
  </CardContent>
  <CardFooter className="gap-2">
    <button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded px-4 py-2 text-sm font-medium">
      Mark all as read
    </button>
    <button className="border-border hover:bg-primary hover:text-primary-foreground rounded border px-4 py-2 text-sm font-medium">
      Settings
    </button>
  </CardFooter>
</Card>
```

A craft playground imports its parts from `@/features/craft/playground`. Assemble every part, as `src/features/craft/playgrounds/popover-playground.tsx` does.

```tsx
<Playground
  title="Popover Transform Origin Demo"
  description="Click the button and watch how the transform-origin affects the popover animation."
  allowOverflow
>
  <PlaygroundCanvas backgroundPattern="dots" className="overflow-visible!" />
  <PlaygroundCode code={code} />
  <PlaygroundControls className="mt-6 space-y-4">
    <SelectControl
      label="Transform Origin"
      value={transformOrigin}
      onChange={setTransformOrigin}
      options={[
        { label: "Top Left", value: "top left" },
        { label: "Top Center", value: "top center" },
        { label: "Top Right", value: "top right" },
        { label: "Center", value: "center" },
        { label: "Bottom Left", value: "bottom left" },
        { label: "Bottom Center", value: "bottom center" },
        { label: "Bottom Right", value: "bottom right" },
      ]}
    />
    <ButtonControl
      label={isOpen ? "Close Popover" : "Open Popover"}
      onClick={() => setIsOpen(!isOpen)}
      variant="primary"
    />
  </PlaygroundControls>
</Playground>
```

`RangeControl` and `DualRangeControl` are the other controls in that module. `ButtonControl` `variant` is `primary` or `secondary`.

MDX tags are the keys of the object in `src/mdx-components.tsx`. `MDXContent` passes that object to the compiled MDX.

## Rules

- Not arbitrary `text-[Npx]`. Use a type role (`text-label` minimum, `text-display` for the hero).
- Not off-scale padding, margin, gap, or space. Use `0`, `1`, `2`, `3`, `4`, `6`, `8`, `12`, `16`, or `20`. Document an exception in `src/design-system/spacing.ts` when a value cannot move.
- Not a second button for the header, footer, hero, theme switch, or MDX copy control. Use `Button`. Exception: `ButtonControl` and the lab exhibits render their own `<button>`.
- Not a text navigation link built as `Button`. Use `next/link`. An icon link that should look like `Button` passes `render={<Link href="..." />}` from `next/link`. `ProjectCard` and `ExhibitTile` use `Link` from `next-view-transitions`.
- Not a hex color or a `text-gray-*` class on a component in `src/design-system/components`. Use a color from the `@theme inline` list in `src/design-system/tokens.css`, such as `bg-primary` or `text-muted-foreground`. Exception: `src/mdx-components.tsx`, `src/features/craft/playground/playground-code.tsx`, and the rehype and Shiki rules in `src/app/globals.css` use gray palette classes and hex.
- Not `text-primary` for inline text. Use `text-link`. `primary` stays the fill for buttons and other primary surfaces.
- Not a raw color in a craft playground. Use a `--color-playground-*` token from `src/features/craft/playground-tokens.css`. Those tokens are for craft playgrounds only.
- Not string concatenation for class names. Use `cn` from `@/design-system/cn`.
- Not `Section` from `@/shared/layout/section` for a page section. Home sections are a `<section>` in `src/features/home/sections`. `Section` has no importer. Its `backgroundColor` values `blue`, `blue-dark`, and `purple` use `bg-brand-blue-medium`, `bg-brand-blue-dark`, and `bg-brand-purple`, which `src/app/globals.css` does not define.
- Not a new page-width wrapper. Use `Container` from `@/shared/layout/container` (`mx-auto max-w-7xl`). Exception: `src/app/layout.tsx` sets `max-w-6xl` on `<body>`, and `Header` uses its own `max-w-6xl` bar.
- Not a second theme toggle. Use `ThemeSwitcher` from `@/shared/theme/theme-switcher`.
- Not a second logo. Use `Logo` from `@/shared/brand/logo`.
- Not `AspectRatio` for a project image. `PostImage` uses `AspectRatio` with `ratio={16 / 9}`. `ProjectCard` uses `next/image` with `fill` inside `aspect-video`.
- Not `ProjectCard` for a craft card or a post row. Craft cards use `Card`. The posts index uses `next/link` with border classes in `src/features/posts/pages/posts-list-page.tsx`.
- Not an MDX tag that is missing from `src/mdx-components.tsx`. `content/craft/ripple-button.mdx` renders `<RippleButtonDemo />`, and that key is not in the map.
- Where two components overlap, follow the "Use" clause on each line in `src/COMPONENTS.md`.

## Exceptions

- `src/features/lab/exhibits/**` is exempt from `design-system/no-raw-values`. An exhibit recreates another product, so its hex values are that design. The like-button `hsl(${...})` is computed.

## Where things live

- Index: `src/COMPONENTS.md`
- Tokens and theme variables: `src/design-system/tokens.css`
- Spacing scale: `src/design-system/spacing.ts`
- Playground palette: `--color-playground-*` on `html` in `src/features/craft/playground-tokens.css`. Craft playgrounds only. Not in `@theme`. `src/app/globals.css` imports that file.
- Class joiner: `cn` in `src/design-system/cn.ts`
- Lint: `eslint.config.mjs` runs `pnpm lint`. `outtrue` registers as `design-system` with primitives `src/design-system/components`. `design-system/one-way-imports` layers, lowest first, are `src/design-system`, `src/shared`, `src/features`, and `src/app`. Enforced: `design-system/one-way-imports` (error), `design-system/layout-only-classname` (error), `design-system/no-raw-values` (error). That block ignores `**/*.stories.tsx` and `src/features/lab/generated/**`. `no-raw-values` is off for `src/features/lab/exhibits/**`. `pnpm lint:systomic` is a report-only dry run and is not in CI. It runs systomic (`.oxlintrc.json` and `stylelint.config.mjs`) and then `scripts/lint-scale.mjs`, which flags default or arbitrary font sizes, extra weights, standalone `leading-*` and `tracking-*`, and off-scale padding, margin, gap, and space in `src/`. Allowed values come from `src/design-system/typography.ts` and `src/design-system/spacing.ts`. Lab exhibits and craft playgrounds are exempt as groups. Findings print and do not fail the command. `biome.json` sets no lint rules.
- This skill is copied at `.agents/skills/design-system/SKILL.md` and `.claude/skills/design-system/SKILL.md`. Edit both.
