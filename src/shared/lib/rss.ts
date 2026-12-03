import { compareDesc } from "date-fns";

type FeedPost = {
  title: string;
  description?: string | null;
  date: string;
  url: string;
  published: boolean;
};

const FEED_TITLE = "Robert Crocker";
const FEED_DESCRIPTION =
  "Personal website of Robert Crocker. I build useful things, write about web development, and share interactive experiments.";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderPostFeed(
  posts: readonly FeedPost[],
  siteUrl: string
): string {
  const items = posts
    .filter((post) => post.published)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)))
    .map((post) => {
      const link = escapeXml(`${siteUrl}${post.url}`);
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${link}</link>`,
        `      <guid isPermaLink="true">${link}</guid>`,
        `      <pubDate>${escapeXml(new Date(post.date).toUTCString())}</pubDate>`,
        `      <description>${escapeXml(post.description ?? "")}</description>`,
        "    </item>",
      ].join("\n");
    });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(FEED_TITLE)}</title>`,
    `    <link>${escapeXml(siteUrl)}</link>`,
    `    <description>${escapeXml(FEED_DESCRIPTION)}</description>`,
    `    <atom:link href="${escapeXml(`${siteUrl}/rss.xml`)}" rel="self" type="application/rss+xml" />`,
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}

export function postFeedResponse(
  posts: readonly FeedPost[],
  siteUrl: string
): Response {
  return new Response(renderPostFeed(posts, siteUrl), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
