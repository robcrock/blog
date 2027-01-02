import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { CardSpecimen } from "./card-specimen";
import { cardInteractions } from "./tokens";

const meta = preview.meta({
  component: CardSpecimen,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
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
    await expect(
      canvas.getAllByRole("heading", { level: 3, name: "Card title" })[0]
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Usage" })
    ).toBeVisible();
    await expect(
      canvas.getByText(/primary ring when the link/, { selector: "p" })
    ).toBeVisible();
  },
});
