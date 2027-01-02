import type { ComponentMeta } from "@/design-system/component-meta";

export const postImageMeta = {
  component: "PostImage",
  whenNotToUse: [
    {
      when: "A project card image",
      why: "Project cards use an aspect-video frame with next/image fill, not the MDX article image.",
      instead: "ProjectCard",
    },
  ],
  aliases: ["mdx image", "article image"],
  example:
    '<PostImage src="/images/design-system/article-image.png" alt="Article image" />',
  allowedClasses: [],
  allowedStyles: [],
} satisfies ComponentMeta;
