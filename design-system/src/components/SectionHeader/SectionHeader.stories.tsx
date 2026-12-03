import preview from "../../../.storybook/preview";
import { SectionHeader } from "./SectionHeader";

const meta = preview.meta({
  title: "Layout/SectionHeader",
  component: SectionHeader,
  tags: ["autodocs"],
});

export const Default = meta.story({
  args: { label: "LAB", href: "/lab", linkLabel: "view all" },
});
