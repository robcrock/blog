import type { ComponentMeta } from "@/design-system/component-meta";

export const proseMeta = {
  component: "Prose",
  whenNotToUse: [
    {
      when: "A page title, list row, or card copy outside an MDX article",
      why: "Prose styles the MDX element map for posts and craft essays. Other surfaces use the type roles directly.",
      instead: "text-title, text-lead, or text-body on the page element",
    },
  ],
  aliases: ["mdx", "article body", "post body"],
  example: "<Prose>",
  allowedClasses: [],
  allowedStyles: [],
} satisfies ComponentMeta;
