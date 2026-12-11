import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { Typography } from "./typography";

const meta = preview.meta({
  component: Typography,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Usage" })
    ).toBeVisible();
    await expect(
      canvas.getByText(/display size only for the home name/, {
        selector: "p",
      })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Family" })
    ).toBeVisible();
  },
});
