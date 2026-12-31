import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

import {
  checkSource,
  checkSrc,
  findScaleIssue,
  isScaleCheckExempt,
} from "./scale-check";
import { isSpacingStep } from "./spacing";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");

it("rejects an empty spacing step", () => {
  expect(isSpacingStep("")).toBe(false);
  expect(isSpacingStep("4")).toBe(true);
});

it("flags default and arbitrary font sizes, not roles or colors", () => {
  expect(findScaleIssue("text-sm")).toContain("text-sm");
  expect(findScaleIssue("text-sm")).toContain("text-ui");
  expect(findScaleIssue("md:text-lg")).toContain("md:text-lg");
  expect(findScaleIssue("text-[13px]")).toContain("text-[13px]");
  expect(findScaleIssue("text-ui")).toBeNull();
  expect(findScaleIssue("text-foreground")).toBeNull();
  expect(findScaleIssue("text-center")).toBeNull();
  expect(findScaleIssue("text-muted-foreground")).toBeNull();
});

it("flags weights outside normal, medium, and bold", () => {
  expect(findScaleIssue("font-semibold")).toContain("font-semibold");
  expect(findScaleIssue("font-semibold")).toContain("font-medium");
  expect(findScaleIssue("font-light")).toContain("font-normal");
  expect(findScaleIssue("font-medium")).toBeNull();
  expect(findScaleIssue("font-mono")).toBeNull();
});

it("flags standalone leading and tracking overrides", () => {
  expect(findScaleIssue("leading-tight")).toContain("leading-tight");
  expect(findScaleIssue("tracking-wide")).toContain("tracking-wide");
  expect(findScaleIssue("text-body/6")).toContain("text-body/6");
});

it("flags off-scale padding, margin, gap, and space, including variants", () => {
  expect(findScaleIssue("p-5")).toContain("p-5");
  expect(findScaleIssue("p-5")).toContain("0, 1, 2, 4, 8, 16");
  expect(findScaleIssue("p-3")).toContain("p-3");
  expect(findScaleIssue("gap-6")).toContain("gap-6");
  expect(findScaleIssue("mb-12")).toContain("mb-12");
  expect(findScaleIssue("pb-20")).toContain("pb-20");
  expect(findScaleIssue("gap-1.5")).toContain("gap-1.5");
  expect(findScaleIssue("-mt-10")).toContain("-mt-10");
  expect(findScaleIssue("md:px-5")).toContain("md:px-5");
  expect(findScaleIssue("space-y-1.5")).toContain("space-y-1.5");
  expect(findScaleIssue("p-4")).toBeNull();
  expect(findScaleIssue("-mt-2")).toBeNull();
  expect(findScaleIssue("mx-auto")).toBeNull();
  expect(findScaleIssue("w-5")).toBeNull();
  expect(findScaleIssue("h-10")).toBeNull();
  expect(findScaleIssue("size-5")).toBeNull();
  expect(findScaleIssue("inset-5")).toBeNull();
  expect(findScaleIssue("top-5")).toBeNull();
});

it("honors documented spacing exceptions", () => {
  expect(findScaleIssue("md:pt-44")).toBeNull();
  expect(findScaleIssue("pr-9")).toBeNull();
  expect(findScaleIssue("scroll-mt-28")).toBeNull();
  expect(findScaleIssue("scroll-mt-20")).toBeNull();
  expect(findScaleIssue("pt-44")).toContain("pt-44");
});

it("exempts lab exhibits and playground demos as groups", () => {
  expect(
    isScaleCheckExempt("src/features/lab/exhibits/timer-exhibit.tsx")
  ).toBe(true);
  expect(
    isScaleCheckExempt("src/features/craft/playgrounds/ripple-button.tsx")
  ).toBe(true);
  expect(
    isScaleCheckExempt("src/features/home/sections/hero-section.tsx")
  ).toBe(false);
  expect(
    checkSource(
      'className="text-sm p-5"',
      "src/features/lab/exhibits/timer-exhibit.tsx"
    )
  ).toEqual([]);
});

it("ignores comment placeholders such as gap-*", () => {
  expect(findScaleIssue("gap-*")).toBeNull();
  expect(
    checkSource(
      "/** Call sites may set `gap-*` between footer actions. */\n",
      "src/design-system/components/card.tsx"
    )
  ).toEqual([]);
});

it("reports a planted off-scale class in source", () => {
  const findings = checkSource(
    'export const cls = "flex p-5 text-sm font-semibold leading-none";',
    "src/example.tsx"
  );
  expect(findings.map((finding) => finding.className)).toEqual([
    "p-5",
    "text-sm",
    "font-semibold",
    "leading-none",
  ]);
  expect(findings[0]?.message).toContain("p-5");
  expect(findings[0]?.message).toContain("16");
});

it("scans src and stays report-only on the current tree", () => {
  const findings = checkSrc(root);
  expect(Array.isArray(findings)).toBe(true);
});
