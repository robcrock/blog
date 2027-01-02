import type { ComponentMeta } from "@/design-system/component-meta";

export const transformerCopyButtonMeta = {
  component: "TransformerCopyButton",
  whenNotToUse: [
    {
      when: "A labeled action or a header icon",
      why: "This control copies the nearest pre in an MDX code block. Other actions use Button.",
      instead: "Button",
    },
  ],
  aliases: ["copy code", "copy control"],
  example: "<TransformerCopyButton />",
  allowedClasses: [],
  allowedStyles: [],
} satisfies ComponentMeta;
