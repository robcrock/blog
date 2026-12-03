import preview from "../../../.storybook/preview";
import { Logo } from "./Logo";

const meta = preview.meta({
  title: "Brand/Logo",
  component: Logo,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
});

export const Default = meta.story({
  args: { className: "text-foreground" },
});
