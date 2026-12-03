// src/components/playgrounds/TransformPlayground.stories.tsx
import preview from "../../../../.storybook/preview";
import { TransformPlayground } from "./";

const meta = preview.meta({
  title: "Playgrounds/TransformPlayground",
  component: TransformPlayground,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Interactive playground for demonstrating CSS transforms with live controls.",
      },
    },
  },
  tags: ["autodocs"],
});

export const Default = meta.story();
