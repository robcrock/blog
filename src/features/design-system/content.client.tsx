"use client";

import * as runtime from "react/jsx-runtime";

import { mdxComponents } from "@/mdx-components";
import { prettyCodeOptions } from "@/shared/lib/pretty-code-options";
import { evaluate } from "@mdx-js/mdx";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import codeSample from "../../../content/design-system/code-sample.mdx?raw";
import { ContentView } from "./content-view";

function stripFrontmatter(source: string): string {
  if (!source.startsWith("---")) {
    return source;
  }
  const end = source.indexOf("\n---", 3);
  if (end === -1) {
    return source;
  }
  return source.slice(end + 4);
}

const { default: CodeSample } = await evaluate(stripFrontmatter(codeSample), {
  ...runtime,
  remarkPlugins: [remarkGfm],
  rehypePlugins: [rehypeSlug, [rehypePrettyCode, prettyCodeOptions]],
});

export function Content() {
  return <ContentView codeSample={<CodeSample components={mdxComponents} />} />;
}
