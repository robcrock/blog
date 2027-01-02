import type { ComponentMeta } from "@/design-system/component-meta";

export const dividerMeta = {
  component: "Divider",
  whenNotToUse: [
    {
      when: "A hairline lattice around a grid of tiles",
      why: "The gallery draws top and left edges on the grid and bottom and right edges on each tile so a partial last row stays closed. A Divider is a single rule, not a lattice.",
      instead: "border-l border-t on the grid, border-b border-r on the tile",
    },
    {
      when: "A box around a card, preview, or control",
      why: "A full border belongs on the component that owns the box.",
      instead: "border border-border",
    },
  ],
  aliases: ["rule", "separator", "hairline"],
  replaces: ["hr", "border-t"],
  example: `<Divider className="flex-1" />`,
  allowedClasses: ["flex-1", "self-center"],
  allowedStyles: [],
} satisfies ComponentMeta;
