import type { ComponentMeta } from "@/design-system/component-meta";

export const logoMeta = {
  component: "Logo",
  whenNotToUse: [
    {
      when: "A social icon",
      why: "Social links use the LinkedIn, GitHub, X, and email icons.",
      instead: "renderSocialIcon",
    },
  ],
  aliases: ["site mark", "brand mark"],
  replaces: [],
  example: `<Logo className="h-13.5 w-13.5 md:h-17 md:w-17" />`,
  allowedClasses: ["h-13.5", "w-13.5", "md:h-17", "md:w-17"],
  allowedStyles: [],
} satisfies ComponentMeta;
