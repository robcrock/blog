import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { SpacingAndLayout } from "./spacing-and-layout";
import { spacingUnit } from "./spacing-tokens";

const meta = preview.meta({
  component: SpacingAndLayout,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    for (const name of [
      "Usage",
      "Scale",
      "Exception",
      "Width",
      "Breakpoint",
      "Gutter",
      "Header",
    ]) {
      await expect(
        canvas.getByRole("heading", { level: 3, name })
      ).toBeVisible();
    }
    await expect(
      canvas.getByText(`${spacingUnit.name} ${spacingUnit.label}`)
    ).toBeVisible();
    await expect(canvas.getByText("20 5rem · 80px")).toBeVisible();
    await expect(canvas.getByText("0 0px reset")).toBeVisible();
  },
});
