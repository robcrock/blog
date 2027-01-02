import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(here, "../../..");
const componentsDir = path.join(repoRoot, "src/design-system/components");

function componentModules(): string[] {
  return readdirSync(componentsDir)
    .filter((name) => name.endsWith(".tsx") && !name.endsWith(".stories.tsx"))
    .map((name) => name.replace(/\.tsx$/, ""))
    .sort();
}

function pascalCase(fileBase: string): string {
  return fileBase
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

it("gives every design-system component a meta file and a /design-system specimen", () => {
  const modules = componentModules();
  expect(modules.length).toBeGreaterThan(0);

  const designSystemSources = [
    "catalog.ts",
    "design-system-document.tsx",
    "kitchen-components.tsx",
    "button-specimen.tsx",
    "card-specimen.tsx",
    "aspect-ratio-specimen.tsx",
    "divider-specimen.tsx",
    "logo-components-specimen.tsx",
    "container-specimen.tsx",
    "theme-toggle-specimen.tsx",
    "site-header-specimen.tsx",
    "site-footer-specimen.tsx",
    "prose-specimen.tsx",
    "post-image-specimen.tsx",
    "transformer-copy-button-specimen.tsx",
  ].map((file) => readFileSync(path.join(here, file), "utf8"));
  const joined = designSystemSources.join("\n");

  for (const moduleName of modules) {
    const metaFile = path.join(componentsDir, `${moduleName}.meta.ts`);
    expect(readdirSync(componentsDir), moduleName).toContain(
      `${moduleName}.meta.ts`
    );
    const metaSource = readFileSync(metaFile, "utf8");
    const componentName = pascalCase(moduleName);
    expect(metaSource, moduleName).toContain(`component: "${componentName}"`);
    expect(joined, componentName).toContain(
      `@/design-system/components/${moduleName}`
    );
    expect(joined, componentName).toContain(componentName);
  }
});
