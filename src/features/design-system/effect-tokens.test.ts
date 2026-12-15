import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

import { extractBlock } from "./extract-block";
import { motionTokens, radiusTokens, shadowTokens } from "./tokens";

const here = path.dirname(fileURLToPath(import.meta.url));
const tokensPath = path.join(here, "../../design-system/tokens.css");
const globalsPath = path.join(here, "../../app/globals.css");

function expectGlobalsImportsTokens() {
  const globals = readFileSync(globalsPath, "utf8");
  expect(globals).toContain('@import "../design-system/tokens.css"');
  expect(globals).not.toMatch(/@theme inline\s*\{/);
  expect(globals).not.toMatch(/@theme(?!\s+inline)\s*\{/);
  expect(globals).not.toMatch(/(^|\n)\s*:root\s*\{/);
  expect(globals).not.toMatch(/(^|\n)\s*\.dark\s*\{/);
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

const sorted = (tokens: readonly { name: string; value: string }[]) =>
  [...tokens]
    .map(({ name, value }) => ({ name, value }))
    .sort((a, b) => a.name.localeCompare(b.name));

const css = readFileSync(tokensPath, "utf8");
const theme = extractBlock(css, /@theme(?!\s+inline)\s*\{/);
const root = extractBlock(css, /(^|\n)\s*:root\s*\{/);
const dark = extractBlock(css, /(^|\n)\s*\.dark\s*\{/);

it("imports tokens from src/design-system/tokens.css", () => {
  expectGlobalsImportsTokens();
});

it("matches the radius tokens in tokens.css", () => {
  const fromCss = [
    ...customProps(root, "radius"),
    ...customProps(theme, "radius"),
    ...customProps(dark, "radius"),
  ];

  expect(sorted(radiusTokens)).toEqual(sorted(fromCss));
  for (const token of radiusTokens) {
    const utility =
      token.name === "--radius"
        ? "rounded"
        : `rounded-${token.name.slice("--radius-".length)}`;
    expect(token.className).toBe(utility);
  }
});

it("matches the shadow tokens in tokens.css", () => {
  const fromCss = [
    ...customProps(root, "shadow"),
    ...customProps(theme, "shadow"),
    ...customProps(dark, "shadow"),
  ];

  expect(sorted(shadowTokens)).toEqual(sorted(fromCss));
  for (const token of shadowTokens) {
    expect(token.className).toBe(token.name.slice(2));
  }
});

it("matches the easing and animation tokens in tokens.css", () => {
  const fromCss = [
    ...customProps(root, "ease"),
    ...customProps(theme, "ease"),
    ...customProps(dark, "ease"),
    ...customProps(root, "animate"),
    ...customProps(theme, "animate"),
    ...customProps(dark, "animate"),
  ];

  expect(sorted(motionTokens)).toEqual(sorted(fromCss));
  for (const token of motionTokens) {
    if (token.name.startsWith("--ease-")) {
      expect(token.className).toBe(`ease-(${token.name})`);
    } else {
      expect(token.className).toBe(token.name.slice(2));
      const keyframe = token.value.split(/\s+/)[0];
      expect(theme).toContain(`@keyframes ${keyframe}`);
    }
  }
});
