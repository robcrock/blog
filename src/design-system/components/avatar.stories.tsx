import React from "react";

import preview from "../../../.storybook/preview";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

const meta = preview.meta({
  title: "UI/Avatar",
  component: Avatar,
});

export const Default = meta.story({
  render: () => (
    <Avatar>
      <AvatarImage src="/images/avatar.png" alt="Robert Crocker" />
      <AvatarFallback>RC</AvatarFallback>
    </Avatar>
  ),
});

export const FallbackOnly = meta.story({
  render: () => (
    <Avatar>
      <AvatarFallback>RC</AvatarFallback>
    </Avatar>
  ),
});

export const Large = meta.story({
  render: () => (
    <Avatar className="h-[120px] w-[120px] border-2">
      <AvatarImage src="/images/avatar.png" alt="Robert Crocker" />
      <AvatarFallback>RC</AvatarFallback>
    </Avatar>
  ),
});
