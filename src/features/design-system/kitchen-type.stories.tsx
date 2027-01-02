import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { KitchenType } from "./kitchen-type";

const meta = preview.meta({
  component: KitchenType,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Display")).toBeVisible();
    await expect(canvas.getByText("Title")).toBeVisible();
    await expect(canvas.getByText("Geist")).toBeVisible();
  },
});
