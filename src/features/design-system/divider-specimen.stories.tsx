import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { DividerSpecimen } from "./divider-specimen";

const meta = preview.meta({
  component: DividerSpecimen,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Usage" })
    ).toBeVisible();
    await expect(canvas.getByText("Above the rule")).toBeVisible();
    await expect(canvas.getByText("Section")).toBeVisible();
    await expect(canvas.getAllByRole("separator")).toHaveLength(2);
  },
});
