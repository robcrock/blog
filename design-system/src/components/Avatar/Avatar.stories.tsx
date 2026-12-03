import preview from "../../../.storybook/preview";
import { Avatar, AvatarFallback, AvatarImage } from "./Avatar";

const meta = preview.meta({
  title: "Components/Avatar",
  component: Avatar,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
});

export const WithImage = meta.story({
  render: () => (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="Avatar" />
      <AvatarFallback>RC</AvatarFallback>
    </Avatar>
  ),
});

export const Fallback = meta.story({
  render: () => (
    <Avatar>
      <AvatarFallback>RC</AvatarFallback>
    </Avatar>
  ),
});
