import { pageAlternates } from "@/shared/lib/page-alternates";
import type { Metadata } from "next";

export const designSystemPages = [
  {
    title: "Kitchen sink",
    heading: "Design system",
    documentTitle: "Design system",
    path: "/design-system",
    description:
      "The whole system on one page: color, type, shape, motion, icons, and components.",
    sections: [
      { id: "color", title: "Color" },
      { id: "type", title: "Type" },
      { id: "shape", title: "Shape" },
      { id: "motion-pairs", title: "Motion" },
      { id: "icons", title: "Icons" },
      { id: "components-grid", title: "Components" },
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
    description:
      "Button, Card, AspectRatio, Divider, Logo, Container, ThemeToggle, SiteHeader, SiteFooter, Prose, PostImage, and TransformerCopyButton as they are used on this site.",
    sections: [
      { id: "button", title: "Button" },
      { id: "card", title: "Card" },
      { id: "aspect-ratio", title: "AspectRatio" },
      { id: "divider", title: "Divider" },
      { id: "logo-component", title: "Logo" },
      { id: "container", title: "Container" },
      { id: "theme-toggle", title: "ThemeToggle" },
      { id: "site-header", title: "SiteHeader" },
      { id: "site-footer", title: "SiteFooter" },
      { id: "prose", title: "Prose" },
      { id: "post-image", title: "PostImage" },
      { id: "transformer-copy-button", title: "TransformerCopyButton" },
    ],
  },
  {
    title: "Patterns",
    heading: "Patterns",
    documentTitle: "Patterns · Design system",
    path: "/design-system/patterns",
    description: "MDX element styles that render posts and craft essays.",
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
