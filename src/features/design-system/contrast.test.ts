import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

import { parseDesignMd, type Yaml } from "../../../scripts/ds-theme";
import { colorChannels } from "./color-channels";
import {
  aaLargeMinimum,
  aaNormalMinimum,
  contrastPairs,
  contrastRatio,
  contrastRows,
  contrastRowsFromChannels,
  formatRatio,
  meetsAaLarge,
  meetsAaNormal,
  parseHslChannels,
  type Hsl,
} from "./contrast";
import { extractBlock } from "./extract-block";
import { colorGroups } from "./tokens";

const here = path.dirname(fileURLToPath(import.meta.url));
const tokensPath = path.join(here, "../../design-system/tokens.css");
const globalsPath = path.join(here, "../../app/globals.css");
const designPath = path.join(here, "../../../DESIGN.md");
const buttonPath = path.join(here, "../../design-system/components/button.tsx");

function expectGlobalsImportsTokens() {
  const globals = readFileSync(globalsPath, "utf8");
  expect(globals).toContain('@import "../design-system/tokens.css"');
  expect(globals).not.toMatch(/@theme inline\s*\{/);
  expect(globals).not.toMatch(/@theme(?!\s+inline)\s*\{/);
  expect(globals).not.toMatch(/(^|\n)\s*:root\s*\{/);
  expect(globals).not.toMatch(/(^|\n)\s*\.dark\s*\{/);
}

function referenceLinearize(channel: number): number {
  return channel <= 0.04045
    ? channel / 12.92
    : ((channel + 0.055) / 1.055) ** 2.4;
}

function referenceHslToSrgb(hsl: Hsl): [number, number, number] {
  const s = hsl.s / 100;
  const l = hsl.l / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = (((hsl.h % 360) + 360) % 360) / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r = 0;
  let g = 0;
  let b = 0;
  if (hp < 1) [r, g, b] = [c, x, 0];
  else if (hp < 2) [r, g, b] = [x, c, 0];
  else if (hp < 3) [r, g, b] = [0, c, x];
  else if (hp < 4) [r, g, b] = [0, x, c];
  else if (hp < 5) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const m = l - c / 2;
  return [r + m, g + m, b + m];
}

function referenceLuminance(hsl: Hsl): number {
  const [r, g, b] = referenceHslToSrgb(hsl);
  return (
    0.2126 * referenceLinearize(r) +
    0.7152 * referenceLinearize(g) +
    0.0722 * referenceLinearize(b)
  );
}

function referenceRatio(foreground: Hsl, background: Hsl): number {
  const a = referenceLuminance(foreground);
  const b = referenceLuminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function channelsIn(block: string, name: string): Hsl {
  const match = new RegExp(
    `--${name}:\\s*([\\d.]+\\s+[\\d.]+%\\s+[\\d.]+%)`
  ).exec(block);
  const value = match?.[1];
  if (!value) throw new Error(`Missing --${name}`);
  return parseHslChannels(value);
}

it("matches the WCAG fixtures for black, white, and pure red", () => {
  const black = parseHslChannels("0 0% 0%");
  const white = parseHslChannels("0 0% 100%");
  const red = parseHslChannels("0 100% 50%");

  expect(contrastRatio(black, white)).toBeCloseTo(21, 8);
  expect(referenceRatio(black, white)).toBeCloseTo(21, 8);
  expect(contrastRatio(white, white)).toBeCloseTo(1, 8);
  // hsl(0 100% 50%) is sRGB red. L = 0.2126, ratio = 1.05 / 0.2626.
  expect(contrastRatio(white, red)).toBeCloseTo(1.05 / (0.2126 + 0.05), 8);
  expect(referenceRatio(white, red)).toBeCloseTo(contrastRatio(white, red), 8);
});

function channelString(block: string, name: string): string {
  const match = new RegExp(
    `--${name}:\\s*([\\d.]+)\\s+([\\d.]+%)\\s+([\\d.]+%)`
  ).exec(block);
  if (!match?.[1] || !match[2] || !match[3]) {
    throw new Error(`Missing --${name} in tokens.css`);
  }
  return `${match[1]} ${match[2]} ${match[3]}`;
}

it("imports tokens from src/design-system/tokens.css", () => {
  expectGlobalsImportsTokens();
});

it("recomputes documented contrast pairs from tokens.css", () => {
  const css = readFileSync(tokensPath, "utf8");
  const light = extractBlock(css, /(^|\n)\s*:root\s*\{/);
  const dark = extractBlock(css, /(^|\n)\s*\.dark\s*\{/);
  const names = Object.keys(colorChannels.light).sort();

  expect(Object.keys(colorChannels.dark).sort()).toEqual(names);
  const needed = [
    ...new Set(
      contrastPairs.flatMap((pair) => [pair.foreground, pair.background])
    ),
  ].sort();
  expect(names).toEqual(needed);

  for (const name of names) {
    expect(colorChannels.light[name as keyof typeof colorChannels.light]).toBe(
      channelString(light, name)
    );
    expect(colorChannels.dark[name as keyof typeof colorChannels.dark]).toBe(
      channelString(dark, name)
    );
  }

  expect(contrastRows).toEqual(contrastRowsFromChannels(colorChannels));
  expect(contrastRows).toHaveLength(contrastPairs.length);

  const listed = new Set(
    colorGroups.flatMap((group) => group.tokens.map((token) => token.name))
  );

  for (const [index, pair] of contrastPairs.entries()) {
    expect(listed.has(pair.foreground)).toBe(true);
    expect(listed.has(pair.background)).toBe(true);
    expect(pair.sampleClass).toBe(
      `bg-${pair.background} text-${pair.foreground}`
    );

    const row = contrastRows[index];
    if (!row) throw new Error(`Missing row ${index}`);
    expect(row.foreground).toBe(pair.foreground);
    expect(row.background).toBe(pair.background);

    const lightRatio = referenceRatio(
      channelsIn(light, pair.foreground),
      channelsIn(light, pair.background)
    );
    const darkRatio = referenceRatio(
      channelsIn(dark, pair.foreground),
      channelsIn(dark, pair.background)
    );
    expect(row.light).toBeCloseTo(lightRatio, 8);
    expect(row.dark).toBeCloseTo(darkRatio, 8);
    expect(lightRatio).toBeGreaterThanOrEqual(aaNormalMinimum);
    expect(darkRatio).toBeGreaterThanOrEqual(aaNormalMinimum);
    expect(meetsAaNormal(row.light)).toBe(lightRatio >= aaNormalMinimum);
    expect(meetsAaLarge(row.light)).toBe(lightRatio >= aaLargeMinimum);
    expect(meetsAaNormal(row.dark)).toBe(darkRatio >= aaNormalMinimum);
    expect(meetsAaLarge(row.dark)).toBe(darkRatio >= aaLargeMinimum);
    expect(formatRatio(row.light)).toBe(`${row.light.toFixed(2)}:1`);
  }
});

function asMap(value: Yaml, label: string): { [key: string]: Yaml } {
  if (typeof value === "string" || Array.isArray(value)) {
    throw new Error(`${label} must be a map`);
  }
  return value;
}

function designHsl(theme: { [key: string]: Yaml }, name: string): Hsl {
  const raw = theme[name];
  if (typeof raw !== "string") throw new Error(`Missing DESIGN.md color ${name}`);
  const match = /^hsl\(([-\d.]+)\s+([\d.]+)%\s+([\d.]+)%\)$/.exec(raw);
  if (!match?.[1] || !match[2] || !match[3]) {
    throw new Error(`Not an hsl() color: ${raw}`);
  }
  return parseHslChannels(`${match[1]} ${match[2]}% ${match[3]}%`);
}

it("keeps button-hover and link pairs from DESIGN.md at WCAG AA", () => {
  const source = readFileSync(designPath, "utf8");
  const doc = parseDesignMd(source);
  const colors = asMap(asMap(doc, "DESIGN.md").colors, "colors");
  const pairs = [
    ["primary-foreground", "primary-hover"],
    ["link", "background"],
    ["link", "card"],
  ] as const;

  for (const themeName of ["light", "dark"] as const) {
    const theme = asMap(colors[themeName], `colors.${themeName}`);
    for (const [foreground, background] of pairs) {
      const ratio = contrastRatio(
        designHsl(theme, foreground),
        designHsl(theme, background)
      );
      expect(ratio, `${themeName} ${foreground} on ${background}`).toBeGreaterThanOrEqual(
        aaNormalMinimum
      );
    }
  }

  const button = readFileSync(buttonPath, "utf8");
  expect(button).toContain("hover:bg-primary-hover");
  expect(button).not.toContain("hover:bg-primary/90");
});

it("does not hard-code contrast ratios in the color specimen", () => {
  const source = readFileSync(
    path.join(
      path.dirname(fileURLToPath(import.meta.url)),
      "color-palette.tsx"
    ),
    "utf8"
  );
  expect(source).toContain("contrastRows");
  expect(source).toContain("formatRatio(");
  expect(source).not.toContain("readFileSync");
  expect(source).not.toContain("globalsCssSource");
  expect(source).not.toMatch(/\d+\.\d{2}:1/);
});
