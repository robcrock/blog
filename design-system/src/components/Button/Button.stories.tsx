import preview from "../../../.storybook/preview";
import { Button } from "./Button";

const meta = preview.meta({
  title: "Components/Button",
  component: Button,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "destructive",
        "outline",
        "secondary",
        "ghost",
        "link",
      ],
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg", "icon"],
    },
  },
});

export const Default = meta.story({ args: { children: "Button" } });
export const Destructive = meta.story({
  args: { children: "Delete", variant: "destructive" },
});
export const Outline = meta.story({
  args: { children: "Outline", variant: "outline" },
});
export const Secondary = meta.story({
  args: { children: "Secondary", variant: "secondary" },
});
export const Ghost = meta.story({
  args: { children: "Ghost", variant: "ghost" },
});
export const Link = meta.story({ args: { children: "Link", variant: "link" } });
export const Small = meta.story({ args: { children: "Small", size: "sm" } });
export const Large = meta.story({ args: { children: "Large", size: "lg" } });
export const Icon = meta.story({ args: { children: "→", size: "icon" } });
export const Disabled = meta.story({
  args: { children: "Disabled", disabled: true },
});
