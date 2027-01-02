import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { scaleGroupExemptions, spacingExceptions } from "@/design-system/scale";
import { SITE_URL } from "@/shared/lib/constants";
import { expect, it } from "vitest";

import { designSystemPages } from "./catalog";
import { colorChannels, type ColorChannelName } from "./color-channels";
import { aaNormalMinimum, contrastPairs } from "./contrast";
import { buildDesignSystemTokens, buildLlmsTxt } from "./export";
import {
  breakpoints,
  contentWidths,
  headerSpacers,
  pageGutter,
  readingMeasure,
  spacingScale,
} from "./spacing-tokens";
import { fontFamilies, fontWeights, typeRoles } from "./tokens";
import {
  aspectRatioUsage,
  buttonUsage,
  cardUsage,
  colorUsage,
  containerUsage,
  dividerUsage,
  logoUsage,
  postImageUsage,
  proseUsage,
  siteFooterUsage,
  siteHeaderUsage,
  spacingUsage,
  themeToggleUsage,
  transformerCopyButtonUsage,
  typographyUsage,
} from "./usage-notes";

const tokens = buildDesignSystemTokens();
const llmsTxt = buildLlmsTxt();

function catalogSlug(path: string): string {
  if (path === "/design-system") return "about";
  return path.slice("/design-system/".length);
}

it("serializes to JSON", () => {
  const json = JSON.stringify(tokens);
  expect(JSON.parse(json)).toEqual(tokens);
});

it("names the site and the design system from the canonical origin", () => {
  expect(tokens.metadata).toEqual({
    name: "robcrock.com design system",
    siteUrl: SITE_URL,
    designSystemUrl: `${SITE_URL}/design-system`,
  });
});

it("lists every light and dark semantic color token", () => {
  for (const theme of ["light", "dark"] as const) {
    const exported = tokens.colors[theme];
    const names = Object.keys(colorChannels[theme]).sort();
    expect(Object.keys(exported).sort()).toEqual(names);
    for (const name of names) {
      const channel = name as ColorChannelName;
      const value = colorChannels[theme][channel];
      expect(exported[channel]).toEqual({
        property: `--${channel}`,
        channels: value,
        hsl: `hsl(${value})`,
      });
    }
  }
});

it("includes every contrast pair and marks each one AA for normal text", () => {
  expect(tokens.colors.contrast).toHaveLength(contrastPairs.length);
  for (const [index, pair] of contrastPairs.entries()) {
    const row = tokens.colors.contrast[index];
    expect(row?.foreground).toBe(pair.foreground);
    expect(row?.background).toBe(pair.background);
    expect(row?.sampleClass).toBe(pair.sampleClass);
    for (const theme of ["light", "dark"] as const) {
      const grade = row?.[theme];
      expect(grade?.ratio).toBeGreaterThanOrEqual(aaNormalMinimum);
      expect(grade?.meetsAaNormal).toBe(true);
      expect(grade?.meetsAaLarge).toBe(true);
      expect(grade?.formatted).toBe(`${grade?.ratio.toFixed(2)}:1`);
    }
  }
});

it("includes the spacing and layout fields", () => {
  expect(tokens.spacingAndLayout.spacingScale).toEqual(spacingScale);
  expect(tokens.spacingAndLayout.spacingExceptions).toEqual(spacingExceptions);
  expect(tokens.spacingAndLayout.scaleGroupExemptions).toEqual(
    scaleGroupExemptions
  );
  expect(tokens.spacingAndLayout.contentWidths).toEqual(contentWidths);
  expect(tokens.spacingAndLayout.readingMeasure).toEqual(readingMeasure);
  expect(tokens.spacingAndLayout.breakpoints).toEqual(breakpoints);
  expect(tokens.spacingAndLayout.pageGutter).toEqual(pageGutter);
  expect(tokens.spacingAndLayout.headerSpacers).toEqual(headerSpacers);
  expect(tokens.spacingAndLayout.spacingScale.map((step) => step.name)).toEqual(
    ["0", "1", "2", "4", "8", "16"]
  );
  expect(tokens.spacingAndLayout.contentWidths.length).toBeGreaterThan(0);
  expect(tokens.spacingAndLayout.breakpoints.length).toBeGreaterThan(0);
  expect(tokens.spacingAndLayout.headerSpacers.length).toBeGreaterThan(0);
});

it("includes the typography roles that exist", () => {
  expect(tokens.typography.families).toEqual(fontFamilies);
  expect(tokens.typography.roles).toEqual(typeRoles);
  expect(tokens.typography.weights).toEqual(fontWeights);
  expect(
    tokens.typography.roles.some((role) => role.name === "text-display")
  ).toBe(true);
  expect(tokens.typography.roles.map((role) => role.role)).toEqual([
    "display",
    "title",
    "heading",
    "subheading",
    "lead",
    "body",
    "ui",
    "label",
  ]);
});

it("includes the usage notes as plain text", () => {
  expect(tokens.usage.color).toEqual(colorUsage);
  expect(tokens.usage.typography).toEqual(typographyUsage);
  expect(tokens.usage.spacing).toEqual(spacingUsage);
  expect(tokens.usage.button).toEqual(buttonUsage);
  expect(tokens.usage.card).toEqual(cardUsage);
  expect(tokens.usage.aspectRatio).toEqual(aspectRatioUsage);
  expect(tokens.usage.divider).toEqual(dividerUsage);
  expect(tokens.usage.logo).toEqual(logoUsage);
  expect(tokens.usage.container).toEqual(containerUsage);
  expect(tokens.usage.themeToggle).toEqual(themeToggleUsage);
  expect(tokens.usage.siteHeader).toEqual(siteHeaderUsage);
  expect(tokens.usage.siteFooter).toEqual(siteFooterUsage);
  expect(tokens.usage.prose).toEqual(proseUsage);
  expect(tokens.usage.postImage).toEqual(postImageUsage);
  expect(tokens.usage.transformerCopyButton).toEqual(
    transformerCopyButtonUsage
  );
  for (const note of [
    ...colorUsage,
    ...typographyUsage,
    ...spacingUsage,
    ...buttonUsage,
    ...cardUsage,
    ...aspectRatioUsage,
    ...dividerUsage,
    ...logoUsage,
    ...containerUsage,
    ...themeToggleUsage,
    ...siteHeaderUsage,
    ...siteFooterUsage,
    ...proseUsage,
    ...postImageUsage,
    ...transformerCopyButtonUsage,
  ]) {
    expect(typeof note).toBe("string");
    expect(note.length).toBeGreaterThan(0);
  }
});

it("lists every design system page in the token export and in llms.txt", () => {
  expect(tokens.pages.map((page) => page.path)).toEqual(
    designSystemPages.map((page) => page.path)
  );
  for (const page of designSystemPages) {
    const exported = tokens.pages.find((item) => item.path === page.path);
    const slug = catalogSlug(page.path);
    expect(exported).toMatchObject({
      slug,
      title: page.title,
      group: slug,
      path: page.path,
      description: page.description,
    });
    expect(llmsTxt).toContain(`](${SITE_URL}${page.path})`);
  }
  expect(llmsTxt).toContain(`](${SITE_URL}/design-system/tokens.json)`);
});

it("follows the llms.txt heading and summary shape", () => {
  expect(llmsTxt.startsWith("# robcrock.com\n\n> ")).toBe(true);
  expect(llmsTxt).toContain("\n## Design system\n");
  expect(llmsTxt).toContain("\n## Site\n");
  for (const path of ["/", "/posts", "/craft", "/lab", "/projects"]) {
    const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
    expect(llmsTxt).toContain(`](${url})`);
  }
  expect(llmsTxt.endsWith("\n")).toBe(true);
});

it("does not read the filesystem", () => {
  const source = readFileSync(
    path.join(path.dirname(fileURLToPath(import.meta.url)), "export.ts"),
    "utf8"
  );
  expect(source).not.toContain("node:fs");
  expect(source).not.toContain("readFileSync");
  expect(source).not.toContain("readFile(");
});
