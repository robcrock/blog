import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";

// The MDX map imports next/image, which reads process.env while the module loads.
if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { Content } = await import("./content");
const { highlightedPostCode } = await import("./highlight-post-code");

const meta = preview.meta({
  component: Content,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  args: {
    code: highlightedPostCode,
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      canvas.getByRole("heading", { level: 2, name: "A custom utility" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Why it matters" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "the full note" })
    ).toHaveAttribute("href", "/posts/hiding-scrollbars-in-tailwind");
    await expect(canvas.getByText("strong")).toBeVisible();
    await expect(canvas.getByText("emphasis.")).toBeVisible();
    await expect(canvas.getAllByRole("list")).toHaveLength(2);
    await expect(
      canvas.getByText("The default scrollbar fights the layout.")
    ).toBeVisible();
    await expect(canvas.getByText("globals.css")).toBeVisible();

    const copy = canvas.getByRole("button", { name: "Copy code" });
    const source = copy.parentElement?.querySelector("pre")?.textContent ?? "";
    await expect(source).toContain("export function greet");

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
