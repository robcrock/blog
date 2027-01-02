import type { ComponentMeta } from "@/design-system/component-meta";

export const siteFooterMeta = {
  component: "SiteFooter",
  whenNotToUse: [
    {
      when: "Previous and next links at the end of an article",
      why: "Article footers are page layout. SiteFooter is the site-wide chrome under a Divider.",
      instead: "the page footer",
    },
  ],
  aliases: ["footer", "site chrome"],
  replaces: [],
  example: "<SiteFooter links={SOCIAL_LINKS} />",
  allowedClasses: [],
  allowedStyles: [],
} satisfies ComponentMeta;
