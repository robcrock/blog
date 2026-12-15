import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

import { extractBlock } from "./extract-block";
import { colorGroups } from "./tokens";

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

function channelNames(block: string): string[] {
  const names: string[] = [];
  for (const match of block.matchAll(
    /--([a-z0-9-]+):\s*[\d.]+\s+[\d.]+%\s+[\d.]+%/g
  )) {
    const name = match[1];
    if (name) names.push(name);
  }
  return names;
}

function themeColorNames(block: string): string[] {
  const names: string[] = [];
  for (const match of block.matchAll(
    /--color-([a-z0-9-]+):\s*hsl\(var\(--([a-z0-9-]+)\)\)/g
  )) {
    const name = match[1];
    if (!name || name !== match[2]) {
      throw new Error(
        `Theme color --color-${name ?? "?"} does not use hsl(var(--${name}))`
      );
    }
    names.push(name);
  }
  return names;
}

const sorted = (names: readonly string[]) => [...names].sort();

it("imports tokens from src/design-system/tokens.css", () => {
  expectGlobalsImportsTokens();
});

it("matches the semantic color tokens in tokens.css", () => {
  const css = readFileSync(tokensPath, "utf8");
  const fromRoot = sorted(
    channelNames(extractBlock(css, /(^|\n)\s*:root\s*\{/))
  );
  const fromDark = sorted(
    channelNames(extractBlock(css, /(^|\n)\s*\.dark\s*\{/))
  );
  const fromTheme = sorted(
    themeColorNames(extractBlock(css, /@theme inline\s*\{/))
  );
  const listed = colorGroups.flatMap((group) =>
    group.tokens.map((token) => token.name)
  );

  expect(fromDark).toEqual(fromRoot);
  expect(fromTheme).toEqual(fromRoot);
  expect(sorted(listed)).toEqual(fromRoot);
  expect(new Set(listed).size).toBe(listed.length);
});

it("paints each swatch with that token", () => {
  for (const group of colorGroups) {
    for (const token of group.tokens) {
      expect(token.className).toBe(`bg-${token.name}`);
    }
  }
});
