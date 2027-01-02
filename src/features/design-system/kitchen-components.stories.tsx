import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";

if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { KitchenComponents } = await import("./kitchen-components");

const meta = preview.meta({
  component: KitchenComponents,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Button variants")).toBeVisible();
    await expect(canvas.getByText("Card interactive")).toBeVisible();
    await expect(canvas.getByText("AspectRatio")).toBeVisible();
    await expect(canvas.getByText("Divider")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "GitHub" })).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Outline" })
    ).toBeVisible();
    const disabled = canvas
      .getAllByRole("button", { name: "Button" })
      .find((button) => button.matches(":disabled"));
    await expect(disabled).toBeDisabled();
  },
});
