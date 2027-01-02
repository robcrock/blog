import React from "react";

import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

const meta = preview.meta({
  title: "UI/Card",
  component: Card,
});

export const Default = meta.story({
  render: () => (
    <Card className="w-[380px]">
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>Supporting text</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-ui">
          Body text inside the card.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <button className="bg-primary text-primary-foreground hover:bg-primary-hover rounded px-4 py-2 text-ui font-medium">
          Action
        </button>
        <button className="border-border hover:bg-primary hover:text-primary-foreground rounded border px-4 py-2 text-ui font-medium">
          Secondary
        </button>
      </CardFooter>
    </Card>
  ),
});

export const WithImage = meta.story({
  render: () => (
    <Card className="w-[350px] overflow-hidden">
      <div className="bg-muted h-48 w-full" aria-hidden="true" />
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>Supporting text</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-ui">
          Body text under a full-bleed image.
        </p>
      </CardContent>
      <CardFooter>
        <a href="#" className="text-link text-ui font-medium hover:underline">
          Card link
        </a>
      </CardFooter>
    </Card>
  ),
});

export const Simple = meta.story({
  render: () => (
    <Card className="w-[300px]">
      <CardHeader>
        <CardTitle>Card title</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-ui">Supporting text</p>
      </CardContent>
    </Card>
  ),
});

export const Interactive = meta.story({
  render: () => (
    <Card interaction="interactive" className="w-[380px]">
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>Hover shows a primary ring.</CardDescription>
      </CardHeader>
    </Card>
  ),
  play: async ({ canvas, userEvent }) => {
    const title = canvas.getByRole("heading", { name: "Card title" });
    const card = title.closest("div")?.parentElement;
    await expect(card).toHaveClass("hover:ring-primary");
    await userEvent.hover(title);
    await expect(title).toBeVisible();
  },
});

export const WithoutFooter = meta.story({
  render: () => (
    <Card className="w-[380px]">
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>Supporting text</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-ui">
          Body text with no footer.
        </p>
      </CardContent>
    </Card>
  ),
});
