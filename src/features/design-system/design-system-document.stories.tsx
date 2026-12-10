import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";

// The MDX map imports next/image, which reads process.env while the module loads.
if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { DesignSystemDocument } = await import("./design-system-document");

const meta = preview.meta({
  component: DesignSystemDocument,
  parameters: {
    layout: "padded",
  },
});

export const About = meta.story({
  render: () => (
    <DesignSystemDocument path="/design-system">
      <p>
        This is the small design system behind my site, robcrock.com. It covers
        the foundations (tokens and styles), the components, and the patterns I
        use.
      </p>
    </DesignSystemDocument>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Design system" })
    ).toBeVisible();
    await expect(
      canvas.getByText(/foundations \(tokens and styles\)/)
    ).toBeVisible();
    await expect(canvas.queryByRole("heading", { level: 2 })).toBeNull();
  },
});

export const Foundations = meta.story({
  render: () => <DesignSystemDocument path="/design-system/foundations" />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Foundations" })
    ).toBeVisible();
    for (const name of [
      "Logo",
      "Colors",
      "Typography",
      "Spacing & layout",
      "Radius & shadow",
      "Motion",
    ]) {
      await expect(
        canvas.getByRole("heading", { level: 2, name })
      ).toBeVisible();
    }
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Family" })
    ).toBeVisible();
  },
});

export const Components = meta.story({
  render: () => <DesignSystemDocument path="/design-system/components" />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Components" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Button" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Card" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Variant" })
    ).toBeVisible();
  },
});

export const Patterns = meta.story({
  render: () => <DesignSystemDocument path="/design-system/patterns" />,
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Patterns" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Article" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "A custom utility" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Why it matters" })
    ).toBeVisible();
  },
});
