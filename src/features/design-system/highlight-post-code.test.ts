import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

import {
  highlightedPostCode,
  postCodeSample,
  type HighlightedNode,
} from "./highlight-post-code";

const here = path.dirname(fileURLToPath(import.meta.url));

function textOf(nodes: HighlightedNode[]): string {
  return nodes
    .map((node) => (node.type === "text" ? node.value : textOf(node.children)))
    .join("");
}

it("highlights the specimen the way posts highlight code", () => {
  expect(highlightedPostCode.figure).toMatchObject({
    "data-rehype-pretty-code-figure": "",
  });
  expect(highlightedPostCode.pre).toMatchObject({
    "data-language": "tsx",
    "data-theme": "github-light-high-contrast github-dark-high-contrast",
  });
  expect(highlightedPostCode.code).toMatchObject({
    style: { display: "grid" },
  });
  // rehype-pretty-code puts a space on an otherwise empty line so it does not collapse.
  const visible = textOf(highlightedPostCode.children)
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n$/, "");
  expect(visible).toBe(postCodeSample);
  const serialized = JSON.stringify(highlightedPostCode.children);
  expect(serialized).toContain("--shiki-light");
  expect(serialized).toContain("--shiki-dark");
});

it("keeps the rehype-pretty-code options used for posts", () => {
  const config = readFileSync(
    path.join(here, "../../../contentlayer.config.ts"),
    "utf8"
  );
  const source = readFileSync(
    path.join(here, "highlight-post-code.ts"),
    "utf8"
  );
  for (const snippet of ["theme: SHIKI_THEMES", "keepBackground: true"]) {
    expect(config).toContain(snippet);
    expect(source).toContain(snippet);
  }
});
