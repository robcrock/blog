---
name: design-system
description: How robcrock.com UI is structured, its conventions, and its rules. Use when building or changing any UI, component, layout, or style in this repo.
---

# Design system

Read `DESIGN.md` and the component's `*.meta.ts` under `src/design-system/components/` before you change UI. `src/COMPONENTS.md` lists shared and feature components that those files do not cover.

Use color, type, spacing, radius, shadow, and motion roles from `DESIGN.md`. Do not use raw values.

A file imports only from its own layer or a lower one. Layers, lowest first: `src/design-system`, `src/shared`, `src/features`, `src/app`.

After UI edits, run `pnpm lint` and `pnpm ds:validate`.

To add a token, edit `DESIGN.md`, then run `pnpm ds:theme`. Spacing steps, type roles, weights, and documented spacing exceptions live in `DESIGN.md`. `pnpm ds:validate` enforces them.

After fixing a legacy `shadcn/*` finding recorded in `eslint-suppressions.json`, run `eslint --prune-suppressions` so the unused entry is removed. After fixing a finding recorded in `ds-baseline.json`, run `pnpm ds:validate` so the baseline shrinks, and commit the smaller file. `pnpm ds:validate:ci` fails on a new finding and on a stale baseline.

`src/design-system/components/**` owns appearance. `src/features/lab/exhibits/**` and `src/features/craft/playgrounds/**` are exempt from the `@shadcn/lint` rules and `pnpm ds:validate`.

This skill lives at `.agents/skills/design-system/SKILL.md`.
