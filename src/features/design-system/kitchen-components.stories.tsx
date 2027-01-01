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
    await expect(canvas.getByText("Card hover")).toBeVisible();
    await expect(canvas.getByText("AspectRatio")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "GitHub" })).toBeVisible();
    await expect(
      canvas.getByRole("button", { name: "Toggle theme" })
    ).toBeVisible();
    const disabled = canvas
      .getAllByRole("button", { name: "See all" })
      .find((button) => button.matches(":disabled"));
    await expect(disabled).toBeDisabled();
  },
});
