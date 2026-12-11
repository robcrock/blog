import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { ColorPalette } from "./color-palette";
import {
  documentedContrast,
  formatRatio,
  meetsAaLarge,
  meetsAaNormal,
} from "./contrast";
import { globalsCssSource } from "./globals-css";

const meta = preview.meta({
  component: ColorPalette,
  parameters: {
    layout: "padded",
  },
});

const rows = documentedContrast(globalsCssSource);

function grade(passes: boolean) {
  return passes ? "Pass" : "Fail";
}

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Usage" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 3, name: "Contrast" })
    ).toBeVisible();

    for (const row of rows) {
      const item = canvas
        .getByText(`${row.foreground} on ${row.background}`)
        .closest("li");
      if (!item)
        throw new Error(`Missing ${row.foreground} on ${row.background}`);
      const light = item.querySelector("[data-theme=light]")?.textContent ?? "";
      const dark = item.querySelector("[data-theme=dark]")?.textContent ?? "";
      await expect(light).toContain(formatRatio(row.light));
      await expect(light).toContain(
        `Normal ${grade(meetsAaNormal(row.light))}`
      );
      await expect(light).toContain(`Large ${grade(meetsAaLarge(row.light))}`);
      await expect(dark).toContain(formatRatio(row.dark));
      await expect(dark).toContain(`Normal ${grade(meetsAaNormal(row.dark))}`);
      await expect(dark).toContain(`Large ${grade(meetsAaLarge(row.dark))}`);
    }
  },
});
