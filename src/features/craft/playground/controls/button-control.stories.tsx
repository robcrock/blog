import { expect, fn } from "storybook/test";

import preview from "../../../../../.storybook/preview";
import { ButtonControl } from "./button-control";

const meta = preview.meta({
  component: ButtonControl,
  args: {
    onClick: fn(),
  },
});

export const Primary = meta.story({
  args: {
    label: "Open Popover",
    variant: "primary",
  },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Open Popover" });
    await expect(button).toHaveClass("focus-visible:ring-primary");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const Secondary = meta.story({
  args: {
    label: "Reset",
    variant: "secondary",
  },
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Reset" });
    await expect(button).toHaveClass("focus-visible:ring-secondary");
    await userEvent.tab();
    await expect(button).toHaveFocus();
  },
});
