/**
 * Allowed padding, margin, gap, and space steps for this site.
 * `0` is a reset. Tailwind's default spacing utilities still compile.
 * A report-only lint check imports this list.
 */
export const spacingSteps = [0, 1, 2, 4, 8, 16] as const;

export type SpacingStep = (typeof spacingSteps)[number];

export const spacingScaleSteps = [1, 2, 4, 8, 16] as const;

export function isSpacingStep(value: string | number): boolean {
  if (typeof value === "string" && value.trim() === "") return false;
  const step = typeof value === "number" ? value : Number(value);
  return (
    Number.isFinite(step) && (spacingSteps as readonly number[]).includes(step)
  );
}

/**
 * Off-scale spacing that stays because moving it would break layout.
 */
export const spacingExceptions = [
  {
    className: "md:pt-44",
    where: "Home hero",
    reason:
      "Places the name in the right column against the dot grid. Step 16 would pull the name up by 112px.",
  },
  {
    className: "pr-9",
    where: "Header social row",
    reason:
      'Reserves the 36px width of the overlay theme button (`size="icon"` is 36×36). Step 8 would collide; step 16 would open a larger gap.',
  },
  {
    className: "scroll-mt-28",
    where: "Design system sections",
    reason:
      "Clears the fixed header (84px from `md`) with room for the section heading. The outline activation line uses the same 112px offset.",
  },
  {
    className: "scroll-mt-20",
    where: "Home sections",
    reason:
      "Clears the fixed header on small screens (70px). Step 16 is 64px and would hide the section heading under the header.",
  },
] as const;

/**
 * Lab exhibit internals and playground demo styling keep default
 * Tailwind classes so those recreations stay unchanged.
 */
export const scaleGroupExemptions = [
  {
    path: "src/features/lab/exhibits/",
    where: "Lab exhibits",
    reason: "Exhibit internals recreate another product or demo layout.",
  },
  {
    path: "src/features/craft/playgrounds/",
    where: "Craft playgrounds",
    reason: "Playground demo styling recreates the essay demo.",
  },
] as const;
