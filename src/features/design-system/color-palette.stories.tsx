import preview from "../../../.storybook/preview";
import { ColorPalette } from "./color-palette";

const meta = preview.meta({
  component: ColorPalette,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story();
