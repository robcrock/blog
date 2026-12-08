import type { ComponentPropsWithoutRef, CSSProperties } from "react";

import {
  createHighlighterCoreSync,
  createJavaScriptRegexEngine,
} from "@shikijs/core";
import tsx from "@shikijs/langs/tsx";
import githubDark from "@shikijs/themes/github-dark-high-contrast";
import githubLight from "@shikijs/themes/github-light-high-contrast";
import rehypePrettyCode, {
  type CharsElement,
  type LineElement,
} from "rehype-pretty-code";

import { SHIKI_THEMES } from "../../shared/lib/shiki-themes";

export const postCodeSample = `type Greeting = {
  name: string;
};

export function greet({ name }: Greeting) {
  return \`Hello, \${name}\`;
}`;

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

export type HighlightedNode =
  | { type: "text"; value: string }
  | {
      type: "element";
      tagName: string;
      properties: ComponentPropsWithoutRef<"span">;
      children: HighlightedNode[];
    };

export type HighlightedPostCode = {
  figure: ComponentPropsWithoutRef<"figure">;
  pre: ComponentPropsWithoutRef<"pre">;
  code: ComponentPropsWithoutRef<"code">;
  children: HighlightedNode[];
};

// Same theme, background, and line visitors as contentlayer.config.ts.
// The JavaScript engine matches Oniguruma for this snippet and skips WASM.
const highlighter = createHighlighterCoreSync({
  themes: [githubLight, githubDark],
  langs: [tsx],
  engine: createJavaScriptRegexEngine(),
});

const transform = rehypePrettyCode({
  theme: SHIKI_THEMES,
  keepBackground: true,
  getHighlighter: async () => highlighter as never,
  onVisitLine(node: LineElement) {
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }
  },
  onVisitHighlightedLine(node: LineElement) {
    node.properties.className = [
      ...(node.properties.className ?? []),
      "highlighted-line",
    ];
  },
  onVisitHighlightedChars(node: CharsElement) {
    node.properties.className = ["highlighted-chars"];
  },
});

function cssProperties(style: string): CSSProperties {
  const properties: Record<string, string> = {};
  for (const declaration of style.split(";")) {
    const index = declaration.indexOf(":");
    if (index === -1) continue;
    const property = declaration.slice(0, index).trim();
    const value = declaration.slice(index + 1).trim();
    if (!property || !value) continue;
    const key = property.startsWith("--")
      ? property
      : property.replace(/-([a-z])/g, (_, letter: string) =>
          letter.toUpperCase()
        );
    properties[key] = value;
  }
  return properties;
}

function classNameOf(value: unknown): string | undefined {
  if (typeof value === "string" && value) return value;
  if (!Array.isArray(value)) return undefined;
  const names = value.filter(
    (item): item is string => typeof item === "string"
  );
  return names.length > 0 ? names.join(" ") : undefined;
}

function elementProps(
  properties: Record<string, unknown> | undefined
): ComponentPropsWithoutRef<"span"> {
  const props: Record<string, unknown> = {};
  if (!properties) return props;
  for (const [key, value] of Object.entries(properties)) {
    if (value == null) continue;
    if (key === "className") {
      const className = classNameOf(value);
      if (className) props.className = className;
      continue;
    }
    if (key === "style" && typeof value === "string") {
      props.style = cssProperties(value);
      continue;
    }
    props[key] = value;
  }
  return props;
}

function isElement(
  node: HastNode | undefined
): node is HastNode & { tagName: string; children: HastNode[] } {
  return node?.type === "element" && typeof node.tagName === "string";
}

function convertNode(node: HastNode): HighlightedNode {
  if (node.type === "text") {
    return { type: "text", value: node.value ?? "" };
  }
  if (!isElement(node)) {
    throw new Error(`Unexpected highlighted node ${node.type}`);
  }
  return {
    type: "element",
    tagName: node.tagName,
    properties: elementProps(node.properties),
    children: (node.children ?? []).map(convertNode),
  };
}

function childElement(node: HastNode, tagName: string): HastNode {
  const child = node.children?.find(
    (item) => isElement(item) && item.tagName === tagName
  );
  if (!isElement(child)) {
    throw new Error(`Highlighted code is missing <${tagName}>`);
  }
  return child;
}

async function highlightPostCode(source: string): Promise<HighlightedPostCode> {
  const tree: HastNode = {
    type: "root",
    children: [
      {
        type: "element",
        tagName: "pre",
        properties: {},
        children: [
          {
            type: "element",
            tagName: "code",
            properties: { className: ["language-tsx"] },
            children: [{ type: "text", value: source }],
          },
        ],
      },
    ],
  };

  if (typeof transform !== "function") {
    throw new Error("rehype-pretty-code did not return a transformer");
  }
  await (transform as (node: unknown) => Promise<void>)(tree);

  const figure = tree.children?.[0];
  if (!isElement(figure) || figure.tagName !== "figure") {
    throw new Error("Highlighted code is missing <figure>");
  }
  const pre = childElement(figure, "pre");
  const code = childElement(pre, "code");

  return {
    figure: elementProps(figure.properties),
    pre: elementProps(pre.properties),
    code: elementProps(code.properties),
    children: (code.children ?? []).map(convertNode),
  };
}

export const highlightedPostCode = await highlightPostCode(postCodeSample);
