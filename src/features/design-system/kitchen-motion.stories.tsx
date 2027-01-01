import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { KitchenMotion } from "./kitchen-motion";

const meta = preview.meta({
  component: KitchenMotion,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Button hover")).toBeVisible();
    await expect(canvas.getByText("Card hoverShadow")).toBeVisible();
    await expect(canvas.getByText("fade-in-up")).toBeVisible();
    const plays = canvas.getAllByRole("button", { name: "See all" });
    await userEvent.click(plays[0]!);
    await userEvent.click(plays[1]!);
    await userEvent.click(plays[2]!);
    await expect(plays[0]).toBeEnabled();
  },
});
