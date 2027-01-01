import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import {
  generateScaleTs,
  generateTokensCss,
  parseDesignMd,
  radiusLength,
  readRoundedRule,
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

const roundedMap = `rounded:
  DEFAULT: 0.25rem
  sm: calc(0.25rem - 4px)
  md: calc(0.25rem - 2px)
  lg: 0.25rem`;

const roundedRule = `rounded:
  unit: 2px
  names: [sm, md, lg]
  steps:
    rule: double
    from: 1
    to: 4
  none: 0px
  full: 9999px`;

describe("rounded unit and steps", () => {
  it("emits every named radius as step × unit", () => {
    const rule = readRoundedRule(parseDesignMd(designMd));
    const tokens = generateTokensCss(designMd);

    expect(rule.sizes.map((size) => size.name)).toEqual(["sm", "md", "lg"]);
    expect(rule.steps).toEqual([1, 2, 4]);
    expect(tokens).toContain(`--radius: ${rule.defaultLength};`);
    expect(tokens).toContain(`--radius-none: ${rule.none};`);
    expect(tokens).toContain(`--radius-full: ${rule.full};`);
    expect(tokens).not.toContain("calc(var(--radius)");

    for (const size of rule.sizes) {
      const expected = `${Math.round(size.step * rule.unitAmount * 1000) / 1000}${rule.unitSuffix}`;
      expect(radiusLength(size.step, rule)).toBe(expected);
      expect(size.length).toBe(expected);
      expect(tokens).toContain(`--radius-${size.name}: ${expected};`);
    }
  });

  it("rejects a key-to-value rounded map", () => {
    const mapped = designMd.replace(roundedRule, roundedMap);
    expect(mapped).not.toBe(designMd);
    expect(() => readRoundedRule(parseDesignMd(mapped))).toThrow(
      /\{ unit, names, steps, none, full \}/
    );
    expect(() => generateTokensCss(mapped)).toThrow(
      /\{ unit, names, steps, none, full \}/
    );
  });
});
