import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

import defaultTheme from "tailwindcss/defaultTheme";
import { expect, it } from "vitest";

import { extractBlock } from "./extract-block";
import {
  breakpoints,
  contentWidths,
  headerSpacers,
  pageGutter,
  readingMeasure,
  spacingScale,
  spacingUnit,
} from "./spacing-tokens";

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "../../..");

function read(relativePath: string): string {
  return readFileSync(path.join(root, relativePath), "utf8");
}

function customProps(block: string, prefix: string) {
  const found: { name: string; value: string }[] = [];
  const re = new RegExp(
    `(?:^|\\n)\\s*--(${prefix}(?:-[a-z0-9]+)*)\\s*:\\s*([^;]+);`,
    "g"
  );
  for (const match of block.matchAll(re)) {
    const name = match[1];
    const value = match[2]?.replace(/\s+/g, " ").trim();
    if (!name || !value) continue;
    found.push({ name: `--${name}`, value });
  }
  return found;
}

function expectedRem(step: number, unit: string): string {
  if (!unit.endsWith("rem")) throw new Error(`Spacing unit is ${unit}`);
  const rem = Math.round(step * Number.parseFloat(unit) * 1000) / 1000;
  return rem === 0 ? "0px" : `${rem}rem`;
}

function expectLabel(value: string, label: string) {
  if (value.endsWith("rem")) {
    const px = Math.round(Number.parseFloat(value) * 16 * 1000) / 1000;
    expect(label).toBe(`${value} · ${px}px`);
    return;
  }
  expect(label).toBe(value);
}

function classTokens(source: string, pattern: RegExp): string[] {
  const match = pattern.exec(source);
  const classes = match?.[1];
  if (!classes) throw new Error(`No className for ${pattern}`);
  return classes.split(/\s+/);
}

const tailwindTheme = extractBlock(
  readFileSync(require.resolve("tailwindcss/theme.css"), "utf8"),
  /@theme default\s*\{/
);
const tokens = read("src/design-system/tokens.css");
const globals = read("src/app/globals.css");
const tokensTheme = extractBlock(tokens, /@theme(?!\s+inline)\s*\{/);
const tokensRoot = extractBlock(tokens, /(^|\n)\s*:root\s*\{/);
const tokensDark = extractBlock(tokens, /(^|\n)\s*\.dark\s*\{/);

function props(prefix: string) {
  const map = new Map<string, string>();
  for (const layer of [
    customProps(tailwindTheme, prefix),
    customProps(tokensTheme, prefix),
    customProps(tokensRoot, prefix),
    customProps(tokensDark, prefix),
  ]) {
    for (const item of layer) map.set(item.name, item.value);
  }
  return [...map]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

it("imports tokens from src/design-system/tokens.css", () => {
  expect(globals).toContain('@import "../design-system/tokens.css"');
  expect(globals).not.toMatch(/@theme inline\s*\{/);
  expect(globals).not.toMatch(/@theme(?!\s+inline)\s*\{/);
  expect(globals).not.toMatch(/(^|\n)\s*:root\s*\{/);
  expect(globals).not.toMatch(/(^|\n)\s*\.dark\s*\{/);
});

const spacingProps = props("spacing");
const unit = spacingProps.find((item) => item.name === "--spacing")?.value;
if (!unit) throw new Error("Missing --spacing");

it("matches the spacing scale to the Tailwind theme", () => {
  expect(spacingProps.filter((item) => item.name !== "--spacing")).toEqual([]);
  expect(spacingUnit.value).toBe(unit);
  expectLabel(spacingUnit.value, spacingUnit.label);

  expect(spacingScale.map((step) => step.name).sort()).toEqual(
    Object.keys(defaultTheme.spacing).sort()
  );

  for (const step of spacingScale) {
    const themeValue =
      defaultTheme.spacing[step.name as keyof typeof defaultTheme.spacing];
    expect(step.value).toBe(themeValue);
    expect(step.widthClass).toBe(
      step.name === "px" ? "w-px" : `w-${step.name}`
    );
    if (step.name === "px") expect(step.value).toBe("1px");
    else expect(step.value).toBe(expectedRem(Number(step.name), unit));
    expectLabel(step.value, step.label);
  }
});

it("matches breakpoints to the Tailwind theme", () => {
  expect(breakpoints.map((breakpoint) => breakpoint.name).sort()).toEqual(
    Object.keys(defaultTheme.screens).sort()
  );
  expect(
    breakpoints
      .map((breakpoint) => ({
        name: breakpoint.token,
        value: breakpoint.value,
      }))
      .sort((a, b) => a.name.localeCompare(b.name))
  ).toEqual(props("breakpoint"));
  for (const breakpoint of breakpoints)
    expectLabel(breakpoint.value, breakpoint.label);
});

const widthSources: Record<string, readonly string[]> = {
  "max-w-6xl": ["src/app/layout.tsx", "src/shared/layout/header.tsx"],
  "max-w-7xl": ["src/shared/layout/container.tsx"],
  "max-w-2xl": ["src/app/design-system/layout.tsx"],
  "max-w-215": [
    "src/features/posts/pages/posts-detail-page.tsx",
    "src/features/craft/pages/craft-detail-page.tsx",
  ],
};

it("matches content widths to the theme and the layout sources", () => {
  expect(contentWidths.map((width) => width.className).sort()).toEqual(
    Object.keys(widthSources).sort()
  );

  for (const width of contentWidths) {
    const named =
      /^max-w-(3xs|2xs|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl)$/.exec(
        width.className
      );
    const step = /^max-w-(\d+(?:\.\d+)?)$/.exec(width.className);
    if (named?.[1]) {
      expect(
        props("container").find(
          (item) => item.name === `--container-${named[1]}`
        )?.value
      ).toBe(width.value);
    } else if (step?.[1]) {
      expect(width.value).toBe(expectedRem(Number(step[1]), unit));
    } else {
      throw new Error(`Unknown width ${width.className}`);
    }
    expectLabel(width.value, width.label);

    for (const file of widthSources[width.className] ?? []) {
      expect(read(file)).toContain(width.className);
    }
  }

  for (const file of widthSources["max-w-215"] ?? []) {
    const article = classTokens(read(file), /<article className="([^"]+)"/);
    expect(article).toContain("max-w-215");
    const measure = /min\((\d+px),100%\)/.exec(article.join(" "));
    expect(measure?.[1]).toBe(readingMeasure.value);
  }

  const pxOf = (value: string) =>
    value.endsWith("rem")
      ? Number.parseFloat(value) * 16
      : Number.parseFloat(value);
  const widest = Math.max(
    ...contentWidths.map((width) => pxOf(width.value)),
    pxOf(readingMeasure.value)
  );
  for (const width of [
    ...contentWidths,
    {
      value: readingMeasure.value,
      px: readingMeasure.px,
      share: readingMeasure.share,
    },
  ]) {
    expect(width.px).toBe(
      width.value.endsWith("px") ? width.value : `${pxOf(width.value)}px`
    );
    expect(width.share).toBe(
      `${Number(((pxOf(width.value) / widest) * 100).toFixed(4))}%`
    );
  }
  expect(
    contentWidths.find((width) => width.className === "max-w-7xl")?.share
  ).toBe("100%");
});

it("matches page gutters and header spacers to the layout sources", () => {
  expect(pageGutter.value).toBe(expectedRem(4, unit));
  expect(pageGutter.className).toBe("px-4");
  expectLabel(pageGutter.value, pageGutter.label);

  expect(
    classTokens(read("src/app/layout.tsx"), /<body className="([^"]+)"/)
  ).toEqual(expect.arrayContaining(["px-4", "max-w-6xl"]));

  const header = read("src/shared/layout/header.tsx");
  const headerClasses = [...header.matchAll(/className="([^"]+)"/g)].map(
    (match) => match[1]?.split(/\s+/) ?? []
  );
  expect(headerClasses.some((tokens) => tokens.includes("px-4"))).toBe(true);
  expect(headerClasses.some((tokens) => tokens.includes("max-w-6xl"))).toBe(
    true
  );

  const spacer = classTokens(
    header,
    /<div className="([^"]+)" aria-hidden="true" \/>/
  );
  expect(spacer).toEqual(headerSpacers.map((item) => item.className));
  for (const item of headerSpacers) {
    const step = Number(/h-(\d+(?:\.\d+)?)$/.exec(item.className)?.[1]);
    expect(item.value).toBe(expectedRem(step, unit));
    expectLabel(item.value, item.label);
  }
});
