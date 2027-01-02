import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { AspectRatioSpecimen } from "./aspect-ratio-specimen";

const meta = preview.meta({
  component: AspectRatioSpecimen,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Usage" })
    ).toBeVisible();
    await expect(canvas.getByText("16 / 9 frame")).toBeVisible();
  },
});
