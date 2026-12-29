/**
 * Allowed padding, margin, gap, and space steps for this site.
 * `0` is a reset. Tailwind's default spacing utilities still compile.
 * A later report-only lint check can import this list.
 */
export const spacingSteps = [0, 1, 2, 3, 4, 6, 8, 12, 16, 20] as const;

export type SpacingStep = (typeof spacingSteps)[number];

export const spacingScaleSteps = [1, 2, 3, 4, 6, 8, 12, 16, 20] as const;

export function isSpacingStep(value: string | number): boolean {
  const step = typeof value === "number" ? value : Number(value);
  return (spacingSteps as readonly number[]).includes(step);
}

/**
 * Off-scale spacing that stays because moving it would break layout
 * or a recreated lab exhibit.
 */
export const spacingExceptions = [
  {
    className: "md:pt-44",
    where: "Home hero",
    reason:
      "Places the name in the right column against the dot grid. Step 20 would pull the name up by 96px.",
  },
  {
    className: "pr-9",
    where: "Header social row",
    reason:
      'Reserves the 36px width of the overlay theme button (`size="icon"` is 36×36). Step 8 would collide; step 12 would open a larger gap.',
  },
  {
    className: "scroll-mt-28",
    where: "Design system sections",
    reason:
      "Clears the fixed header (84px from `md`) with room for the section heading. The outline activation line uses the same 112px offset.",
  },
  {
    className: "mb-2.5",
    where: "Popover origin exhibit",
    reason: "Lab exhibit internals recreate the demo layout.",
  },
  {
    className: "space-y-1.5",
    where: "Popover origin exhibit",
    reason: "Lab exhibit internals recreate the demo layout.",
  },
  {
    className: "pr-5",
    where: "Timer exhibit",
    reason: "Lab exhibit internals recreate the demo layout.",
  },
  {
    className: "gap-1.5",
    where: "Timer exhibit",
    reason: "Lab exhibit internals recreate the demo layout.",
  },
  {
    className: "gap-5",
    where: "Toast exhibit",
    reason: "Lab exhibit internals recreate the demo layout.",
  },
  {
    className: "px-5",
    where: "Toast exhibit",
    reason: "Lab exhibit internals recreate the demo layout.",
  },
] as const;
