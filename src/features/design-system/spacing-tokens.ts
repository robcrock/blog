import { spacingScaleSteps, spacingSteps } from "@/design-system/spacing";
import defaultTheme from "tailwindcss/defaultTheme";

const spacingWidthClass = {
  0: "w-0",
  1: "w-1",
  2: "w-2",
  3: "w-3",
  4: "w-4",
  6: "w-6",
  8: "w-8",
  12: "w-12",
  16: "w-16",
  20: "w-20",
} as const satisfies Record<(typeof spacingSteps)[number], string>;

const spacingUnitRem = Number.parseFloat(defaultTheme.spacing[1]);

export function withPx(value: string): string {
  if (!value.endsWith("rem")) return value;
  const px = Math.round(Number.parseFloat(value) * 16 * 1000) / 1000;
  return `${value} · ${px}px`;
}

export function lengthForStep(step: number): string {
  const rem = Math.round(step * spacingUnitRem * 1000) / 1000;
  return rem === 0 ? "0px" : `${rem}rem`;
}

export const spacingUnit = {
  name: "--spacing",
  value: defaultTheme.spacing[1],
  label: withPx(defaultTheme.spacing[1]),
} as const;

export const spacingScale = spacingSteps.map((step) => {
  const name = String(step) as keyof typeof defaultTheme.spacing;
  const value = defaultTheme.spacing[name];
  return {
    name: String(step),
    value,
    label: withPx(value),
    widthClass: spacingWidthClass[step],
    role: step === 0 ? "reset" : "step",
  };
});

export { spacingScaleSteps, spacingSteps };

const containerWidths = defaultTheme.maxWidth({
  theme(path) {
    if (path === "spacing") return defaultTheme.spacing;
    return undefined;
  },
} as Parameters<typeof defaultTheme.maxWidth>[0]) as Record<string, string>;

function toPx(value: string): number {
  if (value.endsWith("rem")) return Number.parseFloat(value) * 16;
  if (value.endsWith("px")) return Number.parseFloat(value);
  throw new Error(`Cannot size ${value}`);
}

function pxText(value: string): string {
  if (value.endsWith("px")) return value;
  const px = Math.round(toPx(value) * 1000) / 1000;
  return `${px}px`;
}

function shareOf(px: number, widest: number): string {
  return `${Number(((px / widest) * 100).toFixed(4))}%`;
}

function widthValue(className: string): string {
  const named = /^max-w-(3xs|2xs|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl)$/.exec(
    className
  );
  if (named?.[1]) {
    const value = containerWidths[named[1]];
    if (typeof value !== "string") {
      throw new Error(`Missing container width ${named[1]}`);
    }
    return value;
  }

  const step = /^max-w-(\d+(?:\.\d+)?)$/.exec(className);
  if (step?.[1]) return lengthForStep(Number(step[1]));
  throw new Error(`Unknown width ${className}`);
}

const widthDefs = [
  { name: "Page", className: "max-w-6xl", where: "Body and header" },
  { name: "Container", className: "max-w-7xl", where: "Container" },
  { name: "Column", className: "max-w-2xl", where: "Design system layout" },
  { name: "Article", className: "max-w-215", where: "Posts and craft" },
] as const;

const readingValue = "700px";

const widestPx = Math.max(
  ...widthDefs.map((width) => toPx(widthValue(width.className))),
  toPx(readingValue)
);

export const contentWidths = widthDefs.map((width) => {
  const value = widthValue(width.className);
  const px = toPx(value);
  return {
    ...width,
    value,
    label: withPx(value),
    px: pxText(value),
    share: shareOf(px, widestPx),
  };
});

export const readingMeasure = {
  name: "Reading",
  track: "min(700px, 100%)",
  value: readingValue,
  px: pxText(readingValue),
  share: shareOf(toPx(readingValue), widestPx),
  where: "Posts and craft",
};

export const breakpoints = (
  Object.entries(defaultTheme.screens) as [string, string][]
)
  .map(([name, value]) => ({
    name,
    token: `--breakpoint-${name}`,
    value,
    label: withPx(value),
  }))
  .sort((a, b) => Number.parseFloat(a.value) - Number.parseFloat(b.value));

export const pageGutter = {
  className: "px-4",
  value: defaultTheme.spacing[4],
  label: withPx(defaultTheme.spacing[4]),
  where: "Body and header",
} as const;

const headerSpacerDefs = [
  { className: "h-17.5", barClass: "h-17.5" },
  { className: "md:h-21", barClass: "h-21" },
] as const;

export const headerSpacers = headerSpacerDefs.map((spacer) => {
  const step = Number(/h-(\d+(?:\.\d+)?)$/.exec(spacer.className)?.[1]);
  const value = lengthForStep(step);
  return { ...spacer, value, label: withPx(value) };
});
