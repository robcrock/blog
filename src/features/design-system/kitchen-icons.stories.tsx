import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { KitchenIcons } from "./kitchen-icons";

const meta = preview.meta({
  component: KitchenIcons,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Logo")).toBeVisible();
    await expect(canvas.getAllByText("GitHub")[0]).toBeVisible();
    await expect(canvas.getAllByText("LinkedIn")[0]).toBeVisible();
  },
});
