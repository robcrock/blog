import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

import { extractBlock } from "./extract-block";
import {
  buttonSizeNames,
  buttonVariantNames,
  cardInteractions,
} from "./tokens";

const here = path.dirname(fileURLToPath(import.meta.url));

function cvaKeys(source: string, group: string): string[] {
  const variants = extractBlock(source, /variants\s*:\s*\{/);
  const block = extractBlock(
    variants,
    new RegExp(`(?:^|\\n)\\s*${group}\\s*:\\s*\\{`)
  );
  const keys: string[] = [];
  for (const match of block.matchAll(
    /(?:^|\n)\s*(?:"([A-Za-z_][A-Za-z0-9_-]*)"|([A-Za-z_][A-Za-z0-9_]*))\s*:/g
  )) {
    const key = match[1] ?? match[2];
    if (key) keys.push(key);
  }
  return keys;
}

it("matches the button variants and sizes in button.tsx", () => {
  const source = readFileSync(
    path.join(here, "../../design-system/components/button.tsx"),
    "utf8"
  );

  expect([...buttonVariantNames]).toEqual(cvaKeys(source, "variant"));
  expect([...buttonSizeNames]).toEqual(cvaKeys(source, "size"));
});

it("matches the card interactions in card.tsx", () => {
  const source = readFileSync(
    path.join(here, "../../design-system/components/card.tsx"),
    "utf8"
  );

  expect([...cardInteractions]).toEqual(cvaKeys(source, "interaction"));
});
