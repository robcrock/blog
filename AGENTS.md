## Where the design system lives

Source of truth. Edit only here. `src/design-system/tokens.css` holds the tokens. `src/design-system/components` holds the primitives the app imports. `src/features/design-system` is the `/design-system` docs app: specimens, token modules, usage notes, drift tests, and `export.ts`. That feature documents the system. Primitives do not live there.

Storybook is the private workbench for building and testing components in isolation: stories, `@storybook/addon-vitest`, `@storybook/addon-a11y`, and `@storybook/addon-mcp`.

Lint in CI is call-site enforcement over `src/`. `pnpm lint` runs `@shadcn/lint` and outtrue `design-system/one-way-imports` on every PR from `.github/workflows/ci.yml`. `pnpm ds:validate:ci` checks DESIGN.md tokens and `*.meta.ts` contracts. `pnpm lint:systomic` is a report-only dry run of systomic plus the typography and spacing scale check, and is not in CI.

The public home is read-only views generated from that source: `/design-system`, `/design-system/tokens.json`, and `/llms.txt`. Drift tests keep them honest.

## Design system

UI that the app renders lives in `src/design-system`, `src/shared`, and `src/features`.

Read `src/COMPONENTS.md` before building or choosing a component.
Read the `design-system` skill before building any UI.

- Not a shared look pasted onto `Button` `className`. Add the `variant` in `src/design-system/components/button.tsx`.
- Not a hex color in `src/shared`. Use a color from `src/design-system/tokens.css`.
- Layers, lowest first, are `src/design-system`, `src/shared`, `src/features`, and `src/app`. A file imports only from its own layer or a lower one.
- `pnpm lint` enforces `design-system/one-way-imports`, `shadcn/no-restyle`, `shadcn/no-raw-colors`, and `shadcn/no-arbitrary-values` as errors. Primitives are `src/design-system/components`. Call-site restyles and raw colors that those rules miss are reported by `pnpm ds:validate`.
- After fixing a legacy `shadcn/*` finding recorded in `eslint-suppressions.json`, run `eslint --prune-suppressions` so the unused entry is removed.
- `pnpm lint:systomic` also runs the report-only scale check in `scripts/lint-scale.mjs`.
- Run `pnpm ds:validate` after editing UI files and fix new errors.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->

## Motion

Prefer custom easing over built-in CSS easings. Use ease-out when an element enters, exits, or responds to the user. Use ease-in-out when an element moves within the screen. Avoid ease-in. It makes the UI feel slow.

The theme defines one easing custom property: `--ease-out-quart` on `:root` in `src/design-system/tokens.css` (`cubic-bezier(0.165, 0.84, 0.44, 1)`). Use it as `ease-(--ease-out-quart)`. The enter animation is `--animate-fade-in-up` in the `@theme` block of that same file. The other named curves from the old notes (quad, cubic, quint, expo, circ, and the ease-in and ease-in-out sets) are not custom properties in `tokens.css` or the Tailwind theme.

Hover transitions for `color`, `background-color`, and `opacity` use `transition: property 200ms ease`.

Prefer spring animations in Motion and Framer Motion. Avoid a bouncy spring unless the gesture is a drag. Keep motion fast. No animation longer than 1s unless it is illustrative.

Animate from the trigger. Set `transform-origin` accordingly, so a dropdown grows from its button.

Drive Motion with `transform` instead of `x` or `y`, for hardware acceleration:

```tsx
<motion.div style={{ transform: "translateX(100px)" }} />
```

Animate `opacity` and `transform`. Avoid animating `top`, `left`, `width`, and `height`; use `transform`. Keep blur at or under 20px. Use `will-change` sparingly, and only for `transform`, `opacity`, `clipPath`, and `filter`. Never animate a drag gesture with CSS variables.

Radix enter and exit: render the content `asChild` on a `motion` element, from `opacity: 0` and `scale: 0.95` to `opacity: 1` and `scale: 1`. For exit and layout animations, hoist the open state and mount that content with `forceMount` inside `AnimatePresence`.
