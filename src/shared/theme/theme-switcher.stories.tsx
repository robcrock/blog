import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { ThemeSwitcher } from "./theme-switcher";

const meta = preview.meta({
  component: ThemeSwitcher,
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const html = document.documentElement;
    const button = canvas.getByRole("button", { name: "Toggle theme" });
    const start = html.classList.contains("dark") ? "dark" : "light";
    const flipped = start === "dark" ? "light" : "dark";

    await userEvent.click(button);
    await expect(html).toHaveClass(flipped);
    await expect(html).not.toHaveClass(start);

    await userEvent.click(button);
    await expect(html).toHaveClass(start);
    await expect(html).not.toHaveClass(flipped);
  },
});
