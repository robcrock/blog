import type { ComponentMeta } from "@/design-system/component-meta";

export const themeToggleMeta = {
  component: "ThemeToggle",
  whenNotToUse: [
    {
      when: "A generic icon button",
      why: "ThemeToggle is the only control that switches light and dark.",
      instead: '<Button size="icon">',
    },
  ],
  aliases: ["theme switcher", "dark mode toggle"],
  replaces: [],
  example: "<ThemeToggle />",
  allowedClasses: [],
  allowedStyles: [],
} satisfies ComponentMeta;
