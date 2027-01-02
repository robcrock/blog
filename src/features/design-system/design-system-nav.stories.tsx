import { usePathname } from "next/navigation";
import { expect, mocked } from "storybook/test";

import preview from "../../../.storybook/preview";
import { designSystemPages } from "./catalog";

// next/link reads process.env while the module loads.
if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { DesignSystemNav } = await import("./design-system-nav");

const meta = preview.meta({
  component: DesignSystemNav,
  parameters: {
    layout: "padded",
  },
});

async function expectCurrent(
  canvas: {
    getByRole: (role: string, options: { name: string }) => HTMLElement;
  },
  title: string
) {
  await expect(canvas.getByRole("link", { name: title })).toHaveAttribute(
    "aria-current",
    "page"
  );
  for (const page of designSystemPages) {
    if (page.title === title) continue;
    await expect(
      canvas.getByRole("link", { name: page.title })
    ).not.toHaveAttribute("aria-current");
  }
}

export const About = meta.story({
  beforeEach: () => {
    mocked(usePathname).mockReturnValue("/design-system");
  },
  play: async ({ canvas }) => {
    await expectCurrent(canvas, "Kitchen sink");
  },
});

export const Foundations = meta.story({
  beforeEach: () => {
    mocked(usePathname).mockReturnValue("/design-system/foundations");
  },
  play: async ({ canvas }) => {
    await expectCurrent(canvas, "Foundations");
  },
});

export const Components = meta.story({
  beforeEach: () => {
    mocked(usePathname).mockReturnValue("/design-system/components");
  },
  play: async ({ canvas }) => {
    await expectCurrent(canvas, "Components");
  },
});

export const Patterns = meta.story({
  beforeEach: () => {
    mocked(usePathname).mockReturnValue("/design-system/patterns");
  },
  play: async ({ canvas }) => {
    await expectCurrent(canvas, "Patterns");
  },
});
