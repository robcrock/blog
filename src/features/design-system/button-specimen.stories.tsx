import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { ButtonSpecimen } from "./button-specimen";
import { buttonSizeNames, buttonVariantNames } from "./tokens";

const meta = preview.meta({
  component: ButtonSpecimen,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    for (const name of [
      ...buttonVariantNames,
      ...buttonSizeNames,
      "disabled",
    ]) {
      const label = canvas.getAllByText(name)[0];
      await expect(label).toBeVisible();
    }
    await expect(canvas.getAllByText("default")).toHaveLength(2);

    const disabled = canvas
      .getAllByRole("button", { name: "Button" })
      .find((button) => button.matches(":disabled"));
    await expect(disabled).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Icon" })).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Icon large" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Variant" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Usage" })
    ).toBeVisible();
    await expect(
      canvas.getByText(/not focusable/, { selector: "p" })
    ).toBeVisible();
  },
});
