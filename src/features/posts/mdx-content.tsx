import * as runtime from "react/jsx-runtime";

import { Prose } from "@/design-system/components/prose";
import { mdxComponents } from "@/mdx-components";
import { prettyCodeOptions } from "@/shared/lib/pretty-code-options";
import { evaluate } from "@mdx-js/mdx";
import type {
  MDXComponents,
  MDXContent as MDXContentComponent,
} from "mdx/types";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

interface MDXContentProps {
  source: string;
  components?: MDXComponents;
}

const compiled = new Map<string, MDXContentComponent>();

async function compileMdx(source: string): Promise<MDXContentComponent> {
  const cached = compiled.get(source);
  if (cached) {
    return cached;
  }

  const { default: Content } = await evaluate(source, {
    ...runtime,
    baseUrl: import.meta.url,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug, [rehypePrettyCode, prettyCodeOptions]],
  });
  compiled.set(source, Content);
  return Content;
}

export async function MDXBody({
  source,
  components = mdxComponents,
}: MDXContentProps) {
  const Content = await compileMdx(source);
  return <Content components={components} />;
}

export async function MDXContent({ source }: MDXContentProps) {
  return (
    <Prose>
      <MDXBody source={source} />
    </Prose>
  );
}
