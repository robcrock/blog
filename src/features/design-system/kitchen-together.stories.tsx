import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";

if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { KitchenTogether } = await import("./kitchen-together");

const meta = preview.meta({
  component: KitchenTogether,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 2, name: "CRAFT" })
    ).toBeVisible();
    await expect(canvas.getByText("Interactive Dot Grid")).toBeVisible();
    await expect(canvas.getByText("Bookmark Landing Page")).toBeVisible();
    await expect(canvas.getByText("holes")).toBeVisible();
  },
});
