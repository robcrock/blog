import type { Options } from "rehype-pretty-code";

import { SHIKI_THEMES } from "./shiki-themes";

export const prettyCodeOptions = {
  theme: SHIKI_THEMES,
  keepBackground: true,
  onVisitLine(node) {
    // Prevent lines from collapsing in display
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }
  },
  onVisitHighlightedLine(node) {
    node.properties.className = [
      ...(node.properties.className ?? []),
      "highlighted-line",
    ];
  },
  onVisitHighlightedChars(node) {
    node.properties.className = ["highlighted-chars"];
  },
} satisfies Options;
