import type { ComponentMeta } from "@/design-system/component-meta";

export const buttonMeta = {
  component: "Button",
  whenNotToUse: [
    {
      when: "A text link to another page",
      why: 'The footer Design system link, the header logo, and the home See all links are next/link. Header, footer, and hero icon links that should look like Button pass render={<Link href="..." />}.',
      instead: "<Link>",
    },
  ],
  limits: {
    maxLabelChars: 12,
    maxPerView: { prop: "variant", value: "default", max: 7 },
  },
  aliases: ["icon button", "theme toggle", "copy control"],
  replaces: ["button"],
  example: `<Button
              key={href}
              variant="ghost"
              size="icon"
              render={<Link href={href} />}
            >
              {renderSocialIcon({ iconName: icon, size: 20 })}
            </Button>`,
  allowedClasses: ["absolute", "top-4", "right-4", "mt-2"],
  allowedStyles: [],
} satisfies ComponentMeta;
