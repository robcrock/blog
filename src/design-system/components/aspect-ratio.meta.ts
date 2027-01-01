import type { ComponentMeta } from "@/design-system/component-meta";

export const aspectRatioMeta = {
  component: "AspectRatio",
  whenNotToUse: [],
  aliases: ["MDX image frame"],
  replaces: ["div"],
  example: `<AspectRatio ratio={16 / 9}>`,
  allowedClasses: [],
  allowedStyles: [],
} satisfies ComponentMeta;
