import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";

// next/image reads process.env while the module loads.
if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { PostImage } = await import("./post-image");

const meta = preview.meta({
  component: PostImage,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  args: {
    src: "/images/design-system/article-image.png",
    alt: "Article image",
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("img", { name: "Article image" })
    ).toBeVisible();
  },
});
