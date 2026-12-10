import defaultTheme from "tailwindcss/defaultTheme";

type SpacingName = keyof typeof defaultTheme.spacing;

const spacingWidthClass = {
  0: "w-0",
  px: "w-px",
  0.5: "w-0.5",
  1: "w-1",
  1.5: "w-1.5",
  2: "w-2",
  2.5: "w-2.5",
  3: "w-3",
  3.5: "w-3.5",
  4: "w-4",
  5: "w-5",
  6: "w-6",
  7: "w-7",
  8: "w-8",
  9: "w-9",
  10: "w-10",
  11: "w-11",
  12: "w-12",
  14: "w-14",
  16: "w-16",
  20: "w-20",
  24: "w-24",
  28: "w-28",
  32: "w-32",
  36: "w-36",
  40: "w-40",
  44: "w-44",
  48: "w-48",
  52: "w-52",
  56: "w-56",
  60: "w-60",
  64: "w-64",
  72: "w-72",
  80: "w-80",
  96: "w-96",
} as const satisfies Record<SpacingName, string>;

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

function spacingRank(name: string): number {
  if (name === "px") return 0.25;
  return Number(name);
}

export const spacingUnit = {
  name: "--spacing",
  value: defaultTheme.spacing[1],
  label: withPx(defaultTheme.spacing[1]),
} as const;

export const spacingScale = (Object.keys(spacingWidthClass) as SpacingName[])
  .sort((a, b) => spacingRank(String(a)) - spacingRank(String(b)))
  .map((name) => {
    const value = defaultTheme.spacing[name];
    return {
      name: String(name),
      value,
      label: withPx(value),
      widthClass: spacingWidthClass[name],
    };
  });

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
