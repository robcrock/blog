import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import {
  generateScaleTs,
  generateTokensCss,
  parseDesignMd,
  readSpacingRule,
  spacingLength,
} from "./ds-theme";

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const designMd = readFileSync(path.join(repoRoot, "DESIGN.md"), "utf8");

describe("spacing unit and steps", () => {
  it("emits every spacing value as step × unit", () => {
    const rule = readSpacingRule(parseDesignMd(designMd));
    const tokens = generateTokensCss(designMd);
    const scale = generateScaleTs(designMd);

    expect(tokens).toContain(`--spacing: ${rule.unit};`);
    expect(scale).toContain(
      `export const spacingUnit = ${JSON.stringify(rule.unit)};`
    );
    expect(scale).toContain(
      `export const spacingSteps = [${rule.steps.join(", ")}] as const;`
    );
    expect(scale).toContain("export function spacingLength(step: number)");

    for (const step of rule.steps) {
      const expected =
        step === 0
          ? "0px"
          : `${Math.round(step * rule.unitAmount * 1000) / 1000}${rule.unitSuffix}`;
      expect(spacingLength(step, rule)).toBe(expected);
    }
  });
});
