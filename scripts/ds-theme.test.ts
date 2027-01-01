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

  it("generates steps [0, 1, 2, 4, 8, 16] from the doubling rule", () => {
    const rule = readSpacingRule(parseDesignMd(designMd));
    expect(rule.steps).toEqual([0, 1, 2, 4, 8, 16]);
    expect(generateScaleTs(designMd)).toContain(
      "export const spacingSteps = [0, 1, 2, 4, 8, 16] as const;"
    );
  });

  it("rejects a typed steps list", () => {
    const listed = designMd.replace(
      /spacing:\n  unit: 0\.25rem\n  steps:\n    rule: double\n    from: 1\n    to: 16/,
      `spacing:
  unit: 0.25rem
  steps: [0, 1, 2, 4, 8, 16]`
    );
    expect(listed).not.toBe(designMd);
    expect(() => readSpacingRule(parseDesignMd(listed))).toThrow(
      /typed list/
    );
    expect(() => generateTokensCss(listed)).toThrow(/typed list/);
    expect(() => generateScaleTs(listed)).toThrow(/typed list/);
  });

  it("rejects a doubling rule whose to is not from × 2^n", () => {
    const unreachable = designMd.replace("    to: 16", "    to: 12");
    expect(unreachable).not.toBe(designMd);
    expect(() => readSpacingRule(parseDesignMd(unreachable))).toThrow(
      /from × 2\^n/
    );
    expect(() => generateTokensCss(unreachable)).toThrow(/from × 2\^n/);
    expect(() => generateScaleTs(unreachable)).toThrow(/from × 2\^n/);
  });
});
