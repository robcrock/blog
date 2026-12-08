"use client";

import { createElement, type ReactNode } from "react";

import { useMDXComponents } from "@/mdx-components";

import type {
  HighlightedNode,
  HighlightedPostCode,
} from "./highlight-post-code";

function renderHighlighted(nodes: HighlightedNode[]): ReactNode {
  return nodes.map((node, index) => {
    if (node.type === "text") return node.value;
    return createElement(
      node.tagName,
      { ...node.properties, key: index },
      renderHighlighted(node.children)
    );
  });
}

function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="text-muted-foreground font-mono text-xs">{label}</p>
      <div className="mt-4 min-w-0">{children}</div>
    </div>
  );
}

export function Content({ code }: { code: HighlightedPostCode }) {
  const {
    h2: H2,
    h3: H3,
    p: P,
    a: A,
    ul: Ul,
    ol: Ol,
    li: Li,
    blockquote: Blockquote,
    code: Code,
    figure: Figure,
    pre: Pre,
  } = useMDXComponents();

  return (
    <div className="flex min-w-0 flex-col gap-8">
      <Specimen label="h2">
        <H2>A custom utility</H2>
      </Specimen>
      <Specimen label="h3">
        <H3>Why it matters</H3>
      </Specimen>
      <Specimen label="p">
        <P>
          Drop the plugin, keep{" "}
          <A href="/posts/hiding-scrollbars-in-tailwind">the full note</A>
          {", and leave a "}
          <strong>strong</strong>
          {" reason with a little "}
          <em>emphasis.</em>
        </P>
      </Specimen>
      <Specimen label="ul">
        <Ul>
          <Li>No extra dependency</Li>
          <Li>The scrollbar stays hidden</Li>
        </Ul>
      </Specimen>
      <Specimen label="ol">
        <Ol>
          <Li>Add the utility</Li>
          <Li>Use it on the scroller</Li>
        </Ol>
      </Specimen>
      <Specimen label="blockquote">
        <Blockquote>
          <P>The default scrollbar fights the layout.</P>
        </Blockquote>
      </Specimen>
      <Specimen label="code">
        <P>
          Add it in <Code>globals.css</Code>.
        </P>
      </Specimen>
      <Specimen label="pre">
        <Figure {...code.figure}>
          <Pre {...code.pre}>
            <Code {...code.code}>{renderHighlighted(code.children)}</Code>
          </Pre>
        </Figure>
      </Specimen>
    </div>
  );
}
