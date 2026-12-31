import { describe, expect, it } from "vitest";

import { getAllCrafts, getAllPosts, getDesignSystemSample } from "./index";
import { loadCrafts, loadPosts } from "./load";

describe("content loader", () => {
  it("keeps post fields, ISO dates, slug, url, and reading time", () => {
    const posts = loadPosts();
    expect(posts.map((post) => post.slug)).toEqual([
      "frontendmentor-development-process",
      "hiding-scrollbars-in-tailwind",
    ]);

    const hiding = posts.find(
      (post) => post.slug === "hiding-scrollbars-in-tailwind"
    );
    expect(hiding).toMatchObject({
      title: "Hiding Scrollbars in Tailwind",
      topic: "Tailwind CSS",
      date: "2024-09-01T00:00:00.000Z",
      description:
        "A better solution for hiding scrollbars without dependencies",
      published: true,
      url: "/posts/hiding-scrollbars-in-tailwind",
      readingTime: 4,
    });
    expect(hiding?.body.raw.startsWith("\n## TL;DR")).toBe(true);
  });

  it("defaults published to true and keeps unpublished craft entries", () => {
    const crafts = loadCrafts();
    expect(crafts.map((craft) => craft.slug)).toEqual([
      "interactive-dot-grid",
      "origin-aware-popovers",
      "proximity-reveal",
      "ripple-button",
      "transform-explorer",
    ]);

    expect(
      crafts.find((craft) => craft.slug === "ripple-button")?.published
    ).toBe(false);
    expect(
      crafts.find((craft) => craft.slug === "origin-aware-popovers")?.published
    ).toBe(false);
    expect(
      crafts.find((craft) => craft.slug === "proximity-reveal")
    ).toMatchObject({
      published: true,
      url: "/craft/proximity-reveal",
      readingTime: 7,
      video: "/video/proximity-reveal/preview.mp4",
    });
  });

  it("loads the design-system code sample", () => {
    expect(getDesignSystemSample().title).toBe("Code sample");
    expect(getDesignSystemSample().body.raw).toContain("export function greet");
  });

  it("exports cached collections for production callers", () => {
    expect(getAllPosts()).toHaveLength(2);
    expect(getAllCrafts()).toHaveLength(5);
  });
});
