import type { ComponentMeta } from "@/design-system/component-meta";

export const cardMeta = {
  component: "Card",
  whenNotToUse: [
    {
      when: "Footer actions as raw button elements",
      why: "Actions inside a card should use Button so they share variants, the focus ring, and disabled behavior. A raw button restyles the control by hand.",
      instead: "<Button>",
    },
  ],
  aliases: ["craft card", "project card"],
  replaces: [],
  example: `<Card interaction="interactive">`,
  allowedClasses: ["w-full"],
  allowedStyles: [],
} satisfies ComponentMeta;
