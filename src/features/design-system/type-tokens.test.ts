import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { fontWeightClasses, typeRoleClasses } from "@/design-system/typography";
import { expect, it } from "vitest";

import { extractBlock } from "./extract-block";
import { fontFamilies, fontWeights, typeRoles } from "./tokens";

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

const tokensCss = readFileSync(tokensPath, "utf8");
const theme = extractBlock(tokensCss, /@theme(?!\s+inline)\s*\{/);

it("imports tokens from src/design-system/tokens.css", () => {
  expectGlobalsImportsTokens();
});

it("matches every type role in tokens.css", () => {
  for (const role of typeRoles) {
    const token = role.name.replace(/^text-/, "text-");
    expect(declaration(theme, token)).toBe(role.size);
    expect(declaration(theme, `${token}--line-height`)).toBe(role.lineHeight);
    if (role.letterSpacing !== "0") {
      expect(declaration(theme, `${token}--letter-spacing`)).toBe(
        role.letterSpacing
      );
    } else {
      expect(theme).not.toMatch(
        new RegExp(`--${token}--letter-spacing:\\s*[^;]+;`)
      );
    }
  }
});

it("does not define unused custom tracking tokens", () => {
  expect(theme).not.toMatch(/--tracking-tightest:/);
  expect(theme).not.toMatch(/--tracking-tighter:/);
  expect(tokensCss).not.toMatch(/--text-[a-z0-9-]+:\s*initial/);
  expect(tokensCss).not.toMatch(/--font-weight-[a-z0-9-]+:\s*initial/);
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

it("documents only the three weights the site uses", () => {
  expect(fontWeights.map((step) => step.value)).toEqual(["400", "500", "700"]);
  expect(fontWeights.map((step) => step.name)).toEqual([...fontWeightClasses]);
});

it("names every type role from the design-system list", () => {
  expect(typeRoles.map((role) => role.name)).toEqual([...typeRoleClasses]);
});
