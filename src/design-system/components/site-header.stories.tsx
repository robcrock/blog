import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";

if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { SiteHeader } = await import("./site-header");

const meta = preview.meta({
  component: SiteHeader,
  parameters: {
    layout: "fullscreen",
  },
});

export const Visible = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { name: "Robert Crocker" })
    ).toBeVisible();
    await expect(
      canvas.queryByRole("navigation", { name: "Primary" })
    ).toBeNull();
    await expect(canvas.queryByRole("link", { name: "POSTS" })).toBeNull();
    await expect(
      canvas.getByRole("button", { name: "Toggle theme" })
    ).toBeVisible();
  },
});

export const Specimen = meta.story({
  args: {
    placement: "static",
  },
});
