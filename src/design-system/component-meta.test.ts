import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { expect, it } from "vitest";

import type { ComponentMeta } from "./component-meta";

const here = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(here, "..");
const componentsDir = path.join(here, "components");

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return [full];
  });
}

function metaFiles(): string[] {
  return readdirSync(componentsDir)
    .filter((name) => name.endsWith(".meta.ts"))
    .sort();
}

function metaFromModule(mod: Record<string, unknown>): ComponentMeta {
  const found = Object.values(mod).find((value) => {
    if (!value || typeof value !== "object") return false;
    return (
      "component" in value && "example" in value && "whenNotToUse" in value
    );
  });
  if (!found) {
    throw new Error("meta module is missing a ComponentMeta export");
  }
  return found as ComponentMeta;
}

async function loadMeta(file: string): Promise<ComponentMeta> {
  const mod = (await import(
    pathToFileURL(path.join(componentsDir, file)).href
  )) as Record<string, unknown>;
  return metaFromModule(mod);
}

it("imports every component meta file under src/design-system/components", async () => {
  const files = metaFiles();
  expect(files).toEqual([
    "aspect-ratio.meta.ts",
    "button.meta.ts",
    "card.meta.ts",
    "container.meta.ts",
    "divider.meta.ts",
    "logo.meta.ts",
    "post-image.meta.ts",
    "prose.meta.ts",
    "site-footer.meta.ts",
    "site-header.meta.ts",
    "theme-toggle.meta.ts",
    "transformer-copy-button.meta.ts",
  ]);
  for (const file of files) {
    const meta = await loadMeta(file);
    expect(meta.component.length).toBeGreaterThan(0);
  }
});

function collapseWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

it("keeps each example in src outside its meta file, ignoring whitespace", async () => {
  const sources = walk(srcDir);
  for (const file of metaFiles()) {
    const meta = await loadMeta(file);
    const metaPath = path.join(componentsDir, file);
    const example = collapseWhitespace(meta.example);
    const found = sources.some((source) => {
      if (path.resolve(source) === path.resolve(metaPath)) return false;
      return collapseWhitespace(readFileSync(source, "utf8")).includes(example);
    });
    expect(found, `${meta.component} example`).toBe(true);
  }
});

it("requires non-empty when, why, and instead on every whenNotToUse entry", async () => {
  for (const file of metaFiles()) {
    const meta = await loadMeta(file);
    for (const entry of meta.whenNotToUse) {
      expect(entry.when.trim().length).toBeGreaterThan(0);
      expect(entry.why.trim().length).toBeGreaterThan(0);
      expect(entry.instead.trim().length).toBeGreaterThan(0);
    }
  }
});
