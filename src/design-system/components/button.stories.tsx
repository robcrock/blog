import { ArrowUpRight } from "lucide-react";

import preview from "../../../.storybook/preview";
import { Button } from "./button";

const meta = preview.meta({
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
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
      options: ["default", "sm", "lg", "icon", "icon-lg"],
    },
  },
});

export const Default = meta.story({
  args: {
    children: "Button",
    variant: "default",
  },
});

export const Destructive = meta.story({
  args: {
    children: "Delete",
    variant: "destructive",
  },
});

export const Outline = meta.story({
  args: {
    children: "Outline",
    variant: "outline",
  },
});

export const Secondary = meta.story({
  args: {
    children: "Secondary",
    variant: "secondary",
  },
});

export const Ghost = meta.story({
  args: {
    children: "Ghost",
    variant: "ghost",
  },
});

export const Link = meta.story({
  args: {
    children: "Link",
    variant: "link",
  },
});

export const Small = meta.story({
  args: {
    children: "Small Button",
    size: "sm",
  },
});

export const Large = meta.story({
  args: {
    children: "Large Button",
    size: "lg",
  },
});

export const Icon = meta.story({
  args: {
    children: <ArrowUpRight aria-hidden="true" size={20} className="size-5" />,
    size: "icon",
    "aria-label": "Icon",
  },
});

export const IconLarge = meta.story({
  args: {
    children: <ArrowUpRight aria-hidden="true" size={24} className="size-6" />,
    size: "icon-lg",
    "aria-label": "Icon large",
  },
});

export const Disabled = meta.story({
  args: {
    children: "Disabled",
    disabled: true,
  },
});
