import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { getAllCrafts, getAllPosts } from "@/features/content";
import { expect, it } from "vitest";

import { designSystemPage } from "./catalog";
import { kitchenCopy } from "./kitchen-content";

const here = path.dirname(fileURLToPath(import.meta.url));

const kitchenFiles = [
  "kitchen-color.tsx",
  "kitchen-type.tsx",
  "kitchen-shape.tsx",
  "kitchen-motion.tsx",
  "kitchen-icons.tsx",
  "kitchen-components.tsx",
  "kitchen-together.tsx",
  "kitchen-measure.tsx",
  "kitchen-content.ts",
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
    "together",
  ]);
});

it("uses published post and craft titles from the site", () => {
  const posts = getAllPosts().filter((post) => post.published);
  const crafts = getAllCrafts().filter((craft) => craft.published);

  expect(posts.map((post) => post.title)).toEqual(
    expect.arrayContaining([
      kitchenCopy.hidingScrollbars.title,
      kitchenCopy.frontendMentor.title,
    ])
  );
  expect(crafts.map((craft) => craft.title)).toEqual(
    expect.arrayContaining([
      kitchenCopy.crafts.interactiveDotGrid.title,
      kitchenCopy.crafts.proximityReveal.title,
      kitchenCopy.crafts.transformExplorer.title,
    ])
  );
});

it("does not type hex colors or contrast ratios in kitchen sink source", () => {
  for (const file of kitchenFiles) {
    const source = readFileSync(path.join(here, file), "utf8");
    expect(source, file).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(source, file).not.toMatch(/\b\d+\.\d+:1\b/);
    expect(source, file).not.toMatch(/lorem ipsum/i);
    expect(source, file).not.toMatch(/Card title/);
  }
});

it("imports the real Button, Card, and AspectRatio", () => {
  const components = readFileSync(
    path.join(here, "kitchen-components.tsx"),
    "utf8"
  );
  expect(components).toContain("@/design-system/components/button");
  expect(components).toContain("@/design-system/components/card");
  expect(components).toContain("@/design-system/components/aspect-ratio");
  expect(components).toContain("render={<Link");
  expect(components).not.toMatch(/<button[\s>]/);
});
