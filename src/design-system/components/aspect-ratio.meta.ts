import type { ComponentMeta } from "@/design-system/component-meta";

export const aspectRatioMeta = {
  component: "AspectRatio",
  whenNotToUse: [
    {
      when: "A project image",
      why: "ProjectCard frames the image with relative aspect-video overflow-hidden and next/image fill. It does not import AspectRatio.",
      instead: "aspect-video",
    },
    {
      when: "Craft card preview media",
      why: "CraftSection and CraftListPage frame video and image previews with overflow-hidden relative w-full aspect-video bg-muted.",
      instead: "aspect-video",
    },
  ],
  aliases: ["MDX image frame"],
  replaces: ["div"],
  example: `<AspectRatio ratio={16 / 9}>`,
  allowedClasses: [],
  allowedStyles: [],
} satisfies ComponentMeta;
