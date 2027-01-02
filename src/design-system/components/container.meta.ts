import type { ComponentMeta } from "@/design-system/component-meta";

export const containerMeta = {
  component: "Container",
  whenNotToUse: [
    {
      when: "The site chrome bar",
      why: "The body and SiteHeader use max-w-6xl. Container is the wider page column.",
      instead: "the root layout body",
    },
  ],
  aliases: ["page column", "content width"],
  replaces: [],
  example: `<Container className="w-full max-w-2xl min-w-0 md:w-auto md:flex-1">`,
  allowedClasses: ["w-full", "max-w-2xl", "min-w-0", "md:w-auto", "md:flex-1"],
  allowedStyles: [],
} satisfies ComponentMeta;
