import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import type { SocialLink } from "../../social-icons";

if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { SiteFooter } = await import("./site-footer");

const placeholderLinks: SocialLink[] = [
  { label: "Link", href: "#", icon: "GitHub" },
];

const meta = preview.meta({
  component: SiteFooter,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    links: placeholderLinks,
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
