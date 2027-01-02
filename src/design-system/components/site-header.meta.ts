import type { ComponentMeta } from "@/design-system/component-meta";

export const siteHeaderMeta = {
  component: "SiteHeader",
  whenNotToUse: [
    {
      when: "A page title row",
      why: "SiteHeader is the fixed site chrome with the mark, social links, and theme toggle.",
      instead: "a page heading",
    },
  ],
  aliases: ["header", "site chrome"],
  replaces: [],
  example: "<SiteHeader />",
  allowedClasses: [],
  allowedStyles: [],
} satisfies ComponentMeta;
