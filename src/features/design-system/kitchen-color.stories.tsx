import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { KitchenColor } from "./kitchen-color";

const meta = preview.meta({
  component: KitchenColor,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("foreground on background")).toBeVisible();
    await expect(canvas.getByText("muted-foreground on muted")).toBeVisible();
    await expect(
      canvas.getByText("primary-foreground on primary fill")
    ).toBeVisible();
    await expect(
      canvas.getAllByText("Hiding Scrollbars in Tailwind").length
    ).toBeGreaterThan(0);
  },
});
