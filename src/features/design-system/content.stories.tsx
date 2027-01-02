import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";

// The MDX map imports next/image, which reads process.env while the module loads.
if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { Content } = await import("./content.client");

const meta = preview.meta({
  component: Content,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Heading level 1" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Heading level 2" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Heading level 3" })
    ).toBeVisible();
    await expect(canvas.getByRole("link", { name: "link" })).toHaveAttribute(
      "href",
      "#content"
    );
    await expect(canvas.getByText("strong text")).toBeVisible();
    await expect(canvas.getByText("emphasis.")).toBeVisible();
    await expect(canvas.getAllByRole("list")).toHaveLength(2);
    await expect(canvas.getByText("List item")).toBeVisible();
    await expect(canvas.getByText("Blockquote")).toBeVisible();
    await expect(canvas.getByText("inline code")).toBeVisible();
    await expect(canvas.getByRole("img", { name: "Article image" })).toBeVisible();

    const copy = canvas.getByRole("button", { name: "Copy code" });
    const source = copy.parentElement?.querySelector("pre")?.textContent ?? "";
    await expect(source).toContain("export function example");

    let copied = "";
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          copied = text;
        },
      },
    });
    await userEvent.click(copy);
    await expect(canvas.getByRole("button", { name: "Copied!" })).toBeVisible();
    await expect(copied).toBe(source);
  },
});
