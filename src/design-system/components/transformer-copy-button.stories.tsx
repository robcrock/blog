import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import { TransformerCopyButton } from "./transformer-copy-button";

function CopyCodeBlock() {
  return (
    <div className="relative h-24 w-80">
      <pre data-raw-code="const answer = 42;">
        <code>const answer = 42;</code>
      </pre>
      <TransformerCopyButton />
    </div>
  );
}

const meta = preview.meta({
  component: TransformerCopyButton,
  render: () => <CopyCodeBlock />,
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const clipboard = navigator.clipboard;
    const writeText = clipboard?.writeText?.bind(clipboard);
    if (clipboard) {
      clipboard.writeText = async () => {};
    } else {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async () => {} },
      });
    }

    try {
      const button = canvas.getByRole("button", { name: "Copy code" });
      await userEvent.click(button);
      await expect(
        canvas.getByRole("button", { name: "Copied!" })
      ).toBeVisible();
    } finally {
      if (clipboard && writeText) clipboard.writeText = writeText;
    }
  },
});
