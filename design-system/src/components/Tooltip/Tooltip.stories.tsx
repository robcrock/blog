import preview from "../../../.storybook/preview";
import { Button } from "../Button";
import { Tooltip } from "./Tooltip";

const meta = preview.meta({
  title: "Components/Tooltip",
  component: Tooltip,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
});

export const Default = meta.story({
  args: {
    content: "Tooltip content",
    children: <Button variant="outline">Hover me</Button>,
  },
});
