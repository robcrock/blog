import type { ComponentMeta } from "@/design-system/component-meta";

export const cardMeta = {
  component: "Card",
  whenNotToUse: [
    {
      when: "A post row on the posts index",
      why: "PostsListPage renders each post as next/link with border classes, not Card.",
      instead: "<Link>",
    },
    {
      when: "Footer actions as raw button elements",
      why: "The Default Card story puts Mark all as read and Settings in CardFooter as raw <button> elements.",
      instead: "<Button>",
    },
  ],
  aliases: ["craft card", "project card"],
  replaces: ["div"],
  example: `<Card interaction="hover">`,
  allowedClasses: ["w-full", "w-[380px]", "w-[350px]", "w-[300px]", "gap-2"],
  allowedStyles: [],
} satisfies ComponentMeta;
