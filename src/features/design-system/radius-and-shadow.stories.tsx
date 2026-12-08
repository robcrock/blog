import preview from "../../../.storybook/preview";
import { RadiusAndShadow } from "./radius-and-shadow";

const meta = preview.meta({
  component: RadiusAndShadow,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story();
