import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { Components } from "./components";
import {
  buttonSizeNames,
  buttonVariantNames,
  cardInteractions,
} from "./tokens";

const meta = preview.meta({
  component: Components,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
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

    for (const interaction of cardInteractions) {
      const label = canvas.getByText(interaction);
      const card = label.previousElementSibling;
      await expect(card).toBeTruthy();
      if (interaction === "none") {
        await expect(card).not.toHaveClass("hover:ring-primary");
      } else {
        await expect(card).toHaveClass("hover:ring-primary");
        if (!card) throw new Error(`Missing card for ${interaction}`);
        await userEvent.hover(card);
        await expect(card).toBeVisible();
      }
    }
  },
});
