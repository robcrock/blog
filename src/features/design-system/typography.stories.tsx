import preview from "../../../.storybook/preview";
import { Typography } from "./typography";

const meta = preview.meta({
  component: Typography,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story();
