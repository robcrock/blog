import { pageAlternates } from "@/shared/lib/page-alternates";
import type { Metadata } from "next";

export const designSystemPages = [
  {
    title: "Kitchen sink",
    heading: "Design system",
    documentTitle: "Design system",
    path: "/design-system",
    description:
      "The whole system on one page: color, type, shape, motion, icons, components, and a real screen.",
    sections: [
      { id: "color", title: "Color" },
      { id: "type", title: "Type" },
      { id: "shape", title: "Shape" },
      { id: "motion-pairs", title: "Motion" },
      { id: "icons", title: "Icons" },
      { id: "components-grid", title: "Components" },
      { id: "together", title: "Together" },
    ],
  },
  {
    title: "Foundations",
    heading: "Foundations",
    documentTitle: "Foundations · Design system",
    path: "/design-system/foundations",
    description: "Logo, colors, type, spacing, radius, shadow, and motion.",
    sections: [
      { id: "logo", title: "Logo" },
      { id: "colors", title: "Colors" },
      { id: "typography", title: "Typography" },
      { id: "spacing-and-layout", title: "Spacing & layout" },
      { id: "radius-and-shadow", title: "Radius & shadow" },
      { id: "motion", title: "Motion" },
    ],
  },
  {
    title: "Components",
    heading: "Components",
    documentTitle: "Components · Design system",
    path: "/design-system/components",
    description: "Button and Card as they are used on this site.",
    sections: [
      { id: "button", title: "Button" },
      { id: "card", title: "Card" },
    ],
  },
  {
    title: "Patterns",
    heading: "Patterns",
    documentTitle: "Patterns · Design system",
    path: "/design-system/patterns",
    description: "Article text as posts render it.",
    sections: [{ id: "content", title: "Article" }],
  },
] as const;

export type DesignSystemPage = (typeof designSystemPages)[number];
export type DesignSystemPath = DesignSystemPage["path"];
export type DesignSystemSection = DesignSystemPage["sections"][number];
export type DesignSystemSectionId = DesignSystemSection["id"];

export function designSystemPage(path: DesignSystemPath) {
  const page = designSystemPages.find((item) => item.path === path);
  if (!page) throw new Error(`Unknown design system page: ${path}`);
  return page;
}

export function designSystemMetadata(path: DesignSystemPath): Metadata {
  const page = designSystemPage(path);
  return {
    title: page.documentTitle,
    description: page.description,
    alternates: pageAlternates(page.path),
  };
}
