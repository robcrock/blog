import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

import { colorGroups } from "./tokens";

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

it("matches the semantic color tokens in globals.css", () => {
  const css = readFileSync(globalsPath, "utf8");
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
