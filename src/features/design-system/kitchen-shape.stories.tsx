import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { KitchenShape } from "./kitchen-shape";

const meta = preview.meta({
  component: KitchenShape,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("rounded-sm")).toBeVisible();
    await expect(canvas.getByText("shadow-subtle")).toBeVisible();
    await expect(canvas.getByText("shadow-sm")).toBeVisible();
    await expect(canvas.getByText("Interactive Dot Grid")).toBeVisible();
  },
});
