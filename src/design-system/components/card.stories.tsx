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
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-ui">
          Stay up to date with your latest notifications and updates from your
          team.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <button className="bg-primary text-primary-foreground hover:bg-primary-hover rounded px-4 py-2 text-ui font-medium">
          Mark all as read
        </button>
        <button className="border-border hover:bg-primary hover:text-primary-foreground rounded border px-4 py-2 text-ui font-medium">
          Settings
        </button>
      </CardFooter>
    </Card>
  ),
});

export const WithImage = meta.story({
  render: () => (
    <Card className="w-[350px] overflow-hidden">
      <div className="relative h-48 w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/featured-projects/bookmark_landing_page.png"
          alt="Bookmark Landing Page"
          className="h-full w-full object-cover"
        />
      </div>
      <CardHeader>
        <CardTitle>Bookmark Landing Page</CardTitle>
        <CardDescription>Next.js • Tailwind • Shadcn</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-ui">
          This challenge will really test your layout skills. There are also
          areas that will require some JavaScript.
        </p>
      </CardContent>
      <CardFooter>
        <a
          href="#"
          className="text-link text-ui font-medium hover:underline"
        >
          View Project →
        </a>
      </CardFooter>
    </Card>
  ),
});

export const Simple = meta.story({
  render: () => (
    <Card className="w-[300px]">
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-linear-to-br from-purple-500 to-pink-500" />
            <span className="text-ui">Sarah Johnson</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-linear-to-br from-blue-500 to-cyan-500" />
            <span className="text-ui">Mike Chen</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-linear-to-br from-orange-500 to-yellow-500" />
            <span className="text-ui">Emily Davis</span>
          </div>
        </div>
      </CardContent>
    </Card>
  ),
});

export const Hover = meta.story({
  render: () => (
    <Card interaction="hover" className="w-[380px]">
      <CardHeader>
        <CardTitle>Craft card</CardTitle>
        <CardDescription>Hover shows a primary ring.</CardDescription>
      </CardHeader>
    </Card>
  ),
  play: async ({ canvas, userEvent }) => {
    const title = canvas.getByRole("heading", { name: "Craft card" });
    const card = title.closest("div")?.parentElement;
    await expect(card).toHaveClass("hover:ring-primary");
    await userEvent.hover(title);
    await expect(title).toBeVisible();
  },
});

export const HoverShadow = meta.story({
  render: () => (
    <Card interaction="hoverShadow" className="group/card w-[380px]">
      <CardHeader>
        <CardTitle>Project card</CardTitle>
        <CardDescription>Hover shows a primary ring.</CardDescription>
      </CardHeader>
    </Card>
  ),
  play: async ({ canvas, userEvent }) => {
    const title = canvas.getByRole("heading", { name: "Project card" });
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
        <CardTitle>Analytics Overview</CardTitle>
        <CardDescription>Your performance this month</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-ui">Page Views</span>
            <span className="text-heading font-bold">12,543</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-ui">
              Unique Visitors
            </span>
            <span className="text-heading font-bold">8,291</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground text-ui">Bounce Rate</span>
            <span className="text-heading font-bold">42%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  ),
});
