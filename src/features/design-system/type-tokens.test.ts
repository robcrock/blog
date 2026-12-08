import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

import { fontFamilies, textSizes, trackingSteps } from "./tokens";

const globalsPath = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../app/globals.css"
);

function extractBlock(css: string, heading: RegExp): string {
  const match = heading.exec(css);
  if (!match) throw new Error(`Missing ${heading} in globals.css`);
  const open = css.indexOf("{", match.index);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth += 1;
    else if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  throw new Error(`Unclosed ${heading} in globals.css`);
}

function declaration(block: string, name: string): string {
  const match = new RegExp(`--${name}:\\s*([^;]+);`).exec(block);
  const value = match?.[1]?.trim();
  if (!value) throw new Error(`Missing --${name} in globals.css`);
  return value;
}

const theme = extractBlock(
  readFileSync(globalsPath, "utf8"),
  /@theme(?!\s+inline)\s*\{/
);

it("matches the display size in globals.css", () => {
  const shown = textSizes.find((step) => step.name === "text-display");
  expect(shown?.size).toBe(declaration(theme, "text-display"));
});

it("matches the tracking tokens in globals.css", () => {
  const fromCss: { name: string; value: string }[] = [];
  for (const match of theme.matchAll(/--tracking-([a-z0-9-]+):\s*([^;]+);/g)) {
    const name = match[1];
    const value = match[2]?.trim();
    if (!name || !value) continue;
    fromCss.push({ name: `tracking-${name}`, value });
  }

  expect([...trackingSteps]).toEqual(fromCss);
});

it("uses the Geist families from globals.css", () => {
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
