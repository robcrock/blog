import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

import { designSystemPage, designSystemPages } from "./catalog";
import { kitchenCopy } from "./kitchen-content";

const here = path.dirname(fileURLToPath(import.meta.url));

const kitchenFiles = [
  "kitchen-color.tsx",
  "kitchen-type.tsx",
  "kitchen-shape.tsx",
  "kitchen-motion.tsx",
  "kitchen-icons.tsx",
  "kitchen-components.tsx",
  "kitchen-measure.tsx",
  "kitchen-content.ts",
] as const;

const siteContent = [
  "Hiding Scrollbars in Tailwind",
  "My Frontend Mentor Development Process",
  "Interactive Dot Grid",
  "Proximity Reveal",
  "Transform Explorer",
  "Bookmark Landing Page",
  "Ripple",
  "Robert Crocker",
  "See all",
  "Toggle theme",
] as const;

it("puts the kitchen sink sections on /design-system in order", () => {
  expect(
    designSystemPage("/design-system").sections.map((section) => section.id)
  ).toEqual([
    "color",
    "type",
    "shape",
    "motion-pairs",
    "icons",
    "components-grid",
  ]);
});

it("uses placeholder copy that names the component, not site content", () => {
  expect(kitchenCopy.cardTitle).toBe("Card title");
  expect(kitchenCopy.supportingText).toBe("Supporting text");

  const sources = kitchenFiles.map((file) =>
    readFileSync(path.join(here, file), "utf8")
  );
  for (const title of siteContent) {
    for (const [index, source] of sources.entries()) {
      expect(source, kitchenFiles[index]).not.toContain(title);
    }
  }
});

it("does not type hex colors or contrast ratios in kitchen sink source", () => {
  for (const file of kitchenFiles) {
    const source = readFileSync(path.join(here, file), "utf8");
    expect(source, file).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(source, file).not.toMatch(/\b\d+\.\d+:1\b/);
    expect(source, file).not.toMatch(/lorem ipsum/i);
  }
});

it("imports the real Button, Card, AspectRatio, and Divider", () => {
  const components = readFileSync(
    path.join(here, "kitchen-components.tsx"),
    "utf8"
  );
  expect(components).toContain("@/design-system/components/button");
  expect(components).toContain("@/design-system/components/card");
  expect(components).toContain("@/design-system/components/aspect-ratio");
  expect(components).toContain("@/design-system/components/divider");
  expect(components).toContain("render={<Link");
  expect(components).not.toMatch(/<button[\s>]/);
});

it("does not keep a Together section", () => {
  expect(
    designSystemPage("/design-system").sections.map((section) => section.id)
  ).not.toContain("together");
  expect(designSystemPages.map((page) => page.title)).toEqual([
    "Kitchen sink",
    "Foundations",
    "Components",
    "Patterns",
  ]);
  expect(readdirSync(here)).not.toContain("kitchen-together.tsx");
});

it("keeps Patterns samples self-describing", () => {
  const source = readFileSync(path.join(here, "content-view.tsx"), "utf8");
  expect(source).toContain("Heading level 2");
  expect(source).toContain("Body paragraph with a");
  expect(source).toContain("List item");
  expect(source).not.toContain("A custom utility");
  expect(source).not.toContain("Drop the plugin");
  expect(source).not.toContain("The scrollbar stays hidden");
  expect(source).not.toContain("/posts/hiding-scrollbars-in-tailwind");
});
