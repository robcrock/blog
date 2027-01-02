import preview from "../../../.storybook/preview";
import { Divider } from "./divider";

const meta = preview.meta({
  component: Divider,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <p className="text-ui text-muted-foreground">Above the rule</p>
      <Divider />
      <p className="text-ui text-muted-foreground">Below the rule</p>
    </div>
  ),
});

export const InARow = meta.story({
  render: () => (
    <div className="flex w-80 items-center gap-4">
      <span className="text-lead whitespace-nowrap">Section</span>
      <Divider className="flex-1" />
      <span className="text-ui text-muted-foreground">More</span>
    </div>
  ),
});
