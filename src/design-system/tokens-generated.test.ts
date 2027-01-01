import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

import { generateScaleTs, generateTokensCss } from "../../scripts/ds-theme";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "../..");

it("matches tokens.css generated from DESIGN.md", () => {
  const design = readFileSync(path.join(root, "DESIGN.md"), "utf8");
  const tokens = readFileSync(
    path.join(root, "src/design-system/tokens.css"),
    "utf8"
  );
  expect(tokens).toBe(generateTokensCss(design));
});

it("matches scale.ts generated from DESIGN.md", () => {
  const design = readFileSync(path.join(root, "DESIGN.md"), "utf8");
  const scale = readFileSync(
    path.join(root, "src/design-system/scale.ts"),
    "utf8"
  );
  expect(scale).toBe(generateScaleTs(design));
});
