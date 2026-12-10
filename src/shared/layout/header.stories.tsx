import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";

// next/link reads process.env while the module loads.
if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { default: Header } = await import("./header");

const meta = preview.meta({
  component: Header,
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
      canvas.queryByRole("link", { name: "DESIGN SYSTEM" })
    ).toBeNull();
    await expect(
      canvas.queryByRole("link", { name: "Design system" })
    ).toBeNull();

    const hrefs = canvas
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));
    await expect(hrefs).not.toContain("/posts");
    await expect(hrefs).not.toContain("/design-system");
    await expect(
      canvas.getByRole("button", { name: "Toggle theme" })
    ).toBeVisible();
  },
});
