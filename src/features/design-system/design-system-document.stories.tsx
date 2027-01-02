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
        The whole system on one page, rendered from the live components and
        tokens.
      </p>
    </DesignSystemDocument>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Design system" })
    ).toBeVisible();
    await expect(canvas.getByText(/whole system on one page/)).toBeVisible();
    for (const name of [
      "Color",
      "Type",
      "Shape",
      "Motion",
      "Icons",
      "Components",
    ]) {
      await expect(
        canvas.getByRole("heading", { level: 2, name })
      ).toBeVisible();
    }
    await expect(canvas.getAllByText("Card title")[0]).toBeVisible();
    await expect(
      canvas.queryByRole("heading", { name: "Together" })
    ).toBeNull();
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
      canvas.getByRole("heading", { level: 2, name: "Heading level 2" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Heading level 3" })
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
      canvas.getByRole("heading", { level: 2, name: "AspectRatio" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Divider" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Logo" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Container" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "ThemeToggle" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "SiteHeader" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "SiteFooter" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Prose" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "PostImage" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "TransformerCopyButton" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Variant" })
    ).toBeVisible();
  },
});
