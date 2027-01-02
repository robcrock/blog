import { usePathname } from "next/navigation";
import { expect, mocked } from "storybook/test";

import preview from "../../../.storybook/preview";
import { DesignSystemOutline } from "./design-system-outline";

const meta = preview.meta({
  component: DesignSystemOutline,
  parameters: {
    layout: "padded",
  },
});

export const About = meta.story({
  beforeEach: () => {
    mocked(usePathname).mockReturnValue("/design-system");
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("On this page")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Color" })).toHaveAttribute(
      "href",
      "#color"
    );
    await expect(
      canvas.getByRole("link", { name: "Components" })
    ).toHaveAttribute("href", "#components-grid");
  },
});

export const Foundations = meta.story({
  beforeEach: () => {
    mocked(usePathname).mockReturnValue("/design-system/foundations");
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("On this page")).toBeVisible();
    const logo = canvas.getByRole("link", { name: "Logo" });
    await expect(logo).toHaveAttribute("href", "#logo");
    await expect(logo).toHaveAttribute("aria-current", "location");
    await expect(canvas.getByRole("link", { name: "Colors" })).toHaveAttribute(
      "href",
      "#colors"
    );
  },
});

export const Components = meta.story({
  beforeEach: () => {
    mocked(usePathname).mockReturnValue("/design-system/components");
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Button" })).toHaveAttribute(
      "href",
      "#button"
    );
    await expect(canvas.getByRole("link", { name: "Card" })).toHaveAttribute(
      "href",
      "#card"
    );
  },
});

export const Patterns = meta.story({
  beforeEach: () => {
    mocked(usePathname).mockReturnValue("/design-system/patterns");
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Article" })).toHaveAttribute(
      "href",
      "#content"
    );
  },
});
