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
      canvas.getByText(/display only for the home hero name/, {
        selector: "p",
      })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Family" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Role" })
    ).toBeVisible();
    await expect(canvas.getByText("text-title", { exact: false })).toBeVisible();
  },
});
