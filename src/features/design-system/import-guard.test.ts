import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(here, "../../..");

const roots = [
  path.join(repoRoot, "src/features/design-system"),
  path.join(repoRoot, "src/app/design-system"),
];

const forbidden = [
  /(?:from|import)\s*\(?\s*["']@\/features\/craft(?:\/[^"']*)?["']/,
  /(?:from|import)\s*\(?\s*["']@\/features\/lab(?:\/[^"']*)?["']/,
  /(?:from|import)\s*\(?\s*["']@\/features\/content(?:\/[^"']*)?["']/,
  /(?:from|import)\s*\(?\s*["'][^"']*\/content\/[^"']*["']/,
  /(?:from|import)\s*\(?\s*["']content\/[^"']*["']/,
];

function walk(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...walk(full));
      continue;
    }
    if (/\.(ts|tsx|js|jsx|mjs|css)$/.test(entry)) files.push(full);
  }
  return files;
}

it("keeps /design-system files from importing craft, lab, or content", () => {
  const offenders: string[] = [];

  for (const root of roots) {
    for (const file of walk(root)) {
      const source = readFileSync(file, "utf8");
      const relative = path.relative(repoRoot, file);
      for (const pattern of forbidden) {
        if (pattern.test(source)) {
          offenders.push(`${relative} matches ${pattern}`);
        }
      }
    }
  }

  expect(offenders).toEqual([]);
});
