import { type ReactNode } from "react";

import { mdxComponents } from "@/mdx-components";

function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="text-muted-foreground font-mono text-label">{label}</p>
      <div className="mt-4 min-w-0">{children}</div>
    </div>
  );
}

export function ContentView({ codeSample }: { codeSample: ReactNode }) {
  const components = mdxComponents;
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
  } = components;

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
      <Specimen label="pre">{codeSample}</Specimen>
    </div>
  );
}
