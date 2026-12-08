import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { Motion } from "./motion";

const meta = preview.meta({
  component: Motion,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("--ease-out-quart")).toBeVisible();
    await expect(
      canvas.getByText("cubic-bezier(0.165, 0.84, 0.44, 1)")
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole("button", { name: "Replay --ease-out-quart" })
    );
    await expect(
      canvas.getByRole("button", { name: "Replay --ease-out-quart" })
    ).toBeEnabled();

    await expect(canvas.getByText("--animate-fade-in-up")).toBeVisible();
    await expect(
      canvas.getByText(
        "fade-in-up 0.4s cubic-bezier(0.215, 0.61, 0.355, 1) both"
      )
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole("button", { name: "Replay --animate-fade-in-up" })
    );
    await expect(
      canvas.getByRole("button", { name: "Replay --animate-fade-in-up" })
    ).toBeEnabled();
  },
});
