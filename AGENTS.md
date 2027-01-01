## Design system

`DESIGN.md` is the source of truth for tokens, type roles, spacing, rationale, and the Components section. `src/design-system/tokens.css` and `src/design-system/scale.ts` are generated from it. Per-component rules live in `src/design-system/components/*.meta.ts`. `src/COMPONENTS.md` lists shared and feature components. Read the `design-system` skill before building any UI.

`src/features/design-system` is the `/design-system` docs app. Storybook is the private workbench for building and testing components in isolation. The public home is `/design-system`, `/design-system/tokens.json`, and `/llms.txt`.

CI runs `pnpm lint` and `pnpm ds:validate:ci`. After UI edits, run `pnpm lint` and `pnpm ds:validate`. `pnpm ds:validate` enforces DESIGN.md spacing steps, type roles, weights, and documented spacing exceptions. To add a token, edit `DESIGN.md`, then run `pnpm ds:theme`. After fixing a suppressed `shadcn/*` finding, run `eslint --prune-suppressions`. After fixing a baselined validator finding, run `pnpm ds:validate` and commit the smaller `ds-baseline.json`.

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

Motion tokens, including `--ease-out-quart`, fade-in-up, and hover transitions, live in `DESIGN.md`. Use `ease-(--ease-out-quart)` for entering and moving elements.

Prefer spring animations in Motion and Framer Motion. Avoid a bouncy spring unless the gesture is a drag. Keep motion fast. No animation longer than 1s unless it is illustrative.

Animate from the trigger. Set `transform-origin` accordingly, so a dropdown grows from its button.

Drive Motion with `transform` instead of `x` or `y`, for hardware acceleration:

```tsx
<motion.div style={{ transform: "translateX(100px)" }} />
```

Animate `opacity` and `transform`. Avoid animating `top`, `left`, `width`, and `height`; use `transform`. Keep blur at or under 20px. Use `will-change` sparingly, and only for `transform`, `opacity`, `clipPath`, and `filter`. Never animate a drag gesture with CSS variables.

Radix enter and exit: render the content `asChild` on a `motion` element, from `opacity: 0` and `scale: 0.95` to `opacity: 1` and `scale: 1`. For exit and layout animations, hoist the open state and mount that content with `forceMount` inside `AnimatePresence`.
