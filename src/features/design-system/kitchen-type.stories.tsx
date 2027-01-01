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
    await expect(canvas.getByText(/Robert/)).toBeVisible();
    await expect(canvas.getByText(/Crocker/)).toBeVisible();
    await expect(
      canvas.getByText("Hiding Scrollbars in Tailwind")
    ).toBeVisible();
    await expect(canvas.getByText("Geist")).toBeVisible();
  },
});
