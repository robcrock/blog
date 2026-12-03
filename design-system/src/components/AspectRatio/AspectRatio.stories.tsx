import preview from "../../../.storybook/preview";
import { AspectRatio } from "./AspectRatio";

const meta = preview.meta({
  title: "Components/AspectRatio",
  component: AspectRatio,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
});

export const Widescreen = meta.story({
  render: () => (
    <AspectRatio
      ratio={16 / 9}
      className="bg-muted w-[320px] overflow-hidden rounded"
    >
      <div className="text-muted-foreground flex h-full items-center justify-center text-sm">
        16:9
      </div>
    </AspectRatio>
  ),
});
