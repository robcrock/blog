import preview from "../../../.storybook/preview";

import { Logo } from "./logo";

const meta = preview.meta({
  component: Logo,
});

export const Default = meta.story({
  args: {
    className: "h-12 w-12",
  },
});
