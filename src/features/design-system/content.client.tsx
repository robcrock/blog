"use client";

import * as runtime from "react/jsx-runtime";

import { mdxComponents } from "@/mdx-components";
import { prettyCodeOptions } from "@/shared/lib/pretty-code-options";
import { evaluate } from "@mdx-js/mdx";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { ContentView } from "./content-view";

const codeSampleSource = `\`\`\`tsx
export function example() {
  return "Code block";
}
\`\`\`
`;

const { default: CodeSample } = await evaluate(codeSampleSource, {
  ...runtime,
  remarkPlugins: [remarkGfm],
  rehypePlugins: [rehypeSlug, [rehypePrettyCode, prettyCodeOptions]],
});

export function Content() {
  return <ContentView codeSample={<CodeSample components={mdxComponents} />} />;
}
