import { pageAlternates } from "@/shared/lib/page-alternates";
import type { Metadata } from "next";

export const designSystemPages = [
  {
    title: "About",
    path: "/design-system",
    description: "The small design system behind this site.",
    sections: [],
  },
  {
    title: "Foundations",
    path: "/design-system/foundations",
    description: "Logo, colors, type, radius, shadow, and motion.",
    sections: [
      { id: "logo", title: "Logo" },
      { id: "colors", title: "Colors" },
      { id: "typography", title: "Typography" },
      { id: "radius-and-shadow", title: "Radius & shadow" },
      { id: "motion", title: "Motion" },
    ],
  },
  {
    title: "Components",
    path: "/design-system/components",
    description: "Button and Card as they are used on this site.",
    sections: [
      { id: "button", title: "Button" },
      { id: "card", title: "Card" },
    ],
  },
  {
    title: "Patterns",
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
    title: page.title,
    description: page.description,
    alternates: pageAlternates(page.path),
  };
}
