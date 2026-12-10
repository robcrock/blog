import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";

// next/link reads process.env while the module loads.
if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { default: Footer } = await import("./footer");

const meta = preview.meta({
  component: Footer,
  parameters: {
    layout: "fullscreen",
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Design system" });
    await expect(link).toHaveAttribute("href", "/design-system");
    link.focus();
    await expect(link).toHaveFocus();
    await expect(canvas.queryByRole("link", { name: /posts/i })).toBeNull();

    const linkBox = link.getBoundingClientRect();
    const otherLinks = canvas
      .getAllByRole("link")
      .filter((item) => item !== link);
    await expect(otherLinks.length).toBeGreaterThan(0);
    for (const icon of otherLinks) {
      await expect(linkBox.left).toBeLessThan(
        icon.getBoundingClientRect().left
      );
    }
  },
});
