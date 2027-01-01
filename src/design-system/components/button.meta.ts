import type { ComponentMeta } from "@/design-system/component-meta";

export const buttonMeta = {
  component: "Button",
  whenNotToUse: [
    {
      when: "A text link to another page",
      why: "Buttons announce an action; navigation should be a link so it can open in a new tab and be announced as a link.",
      instead: "<Link>",
    },
  ],
  limits: {
    maxLabelChars: 12,
  },
  aliases: ["icon button", "theme toggle", "copy control"],
  replaces: ["button"],
  example:
    '<Button key={href} variant="ghost" size="icon" render={<Link href={href} />} >',
  allowedClasses: ["absolute", "top-4", "right-4", "mt-2"],
  allowedStyles: [],
} satisfies ComponentMeta;
