// src/components/playgrounds/popover-playground.stories.tsx
import preview from "../../../../.storybook/preview";
import { PopoverPlayground } from "./";

const meta = preview.meta({
  title: "Playgrounds/PopoverPlayground",
  component: PopoverPlayground,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Interactive playground demonstrating popover animations with transform-origin. Shows how different transform origins affect the animation's appearance and feel.",
      },
    },
  },
  tags: ["autodocs"],
});

export const Default = meta.story();
