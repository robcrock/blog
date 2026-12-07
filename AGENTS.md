## Design system

UI that the app renders lives in `src/shared` and `src/features`. The repo-root `design-system/` folder is unused by the app.

Read `src/COMPONENTS.md` before building or choosing a component.
Read the `design-system` skill before building any UI.

- Not `design-system/src/components`. Use the file under `src/shared` or `src/features` named in `src/COMPONENTS.md`.
- Not a shared look pasted onto `Button` `className`. Add the `variant` in `src/shared/components/button.tsx`.
- Not a hex color in `src/shared`. Use a color from `src/app/globals.css`.
- A file in `src/shared` does not import `src/features`.
- `pnpm lint` enforces `design-system/one-way-imports` and `design-system/layout-only-classname` as errors, and `design-system/no-raw-values` as a warning. Primitives are `src/shared/components`.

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
