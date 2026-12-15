import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

import { extractBlock } from "./extract-block";
import { fontFamilies, textSizes, trackingSteps } from "./tokens";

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

function declaration(block: string, name: string): string {
  const match = new RegExp(`--${name}:\\s*([^;]+);`).exec(block);
  const value = match?.[1]?.trim();
  if (!value) throw new Error(`Missing --${name} in tokens.css`);
  return value;
}

const theme = extractBlock(
  readFileSync(tokensPath, "utf8"),
  /@theme(?!\s+inline)\s*\{/
);

it("imports tokens from src/design-system/tokens.css", () => {
  expectGlobalsImportsTokens();
});

it("matches the display size in tokens.css", () => {
  const shown = textSizes.find((step) => step.name === "text-display");
  expect(shown?.size).toBe(declaration(theme, "text-display"));
});

it("matches the tracking tokens in tokens.css", () => {
  const fromCss: { name: string; value: string }[] = [];
  for (const match of theme.matchAll(/--tracking-([a-z0-9-]+):\s*([^;]+);/g)) {
    const name = match[1];
    const value = match[2]?.trim();
    if (!name || !value) continue;
    fromCss.push({ name: `tracking-${name}`, value });
  }

  expect([...trackingSteps]).toEqual(fromCss);
});

it("uses the Geist families from tokens.css", () => {
  expect(declaration(theme, "font-sans")).toBe(
    "var(--font-geist-sans), sans-serif"
  );
  expect(declaration(theme, "font-mono")).toBe(
    "var(--font-geist-mono), monospace"
  );
  expect(fontFamilies.map((font) => font.className)).toEqual([
    "font-sans",
    "font-mono",
  ]);
});
