import { type ReactNode } from "react";

import { proseComponents } from "@/design-system/components/prose";

function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="text-muted-foreground text-label font-mono">{label}</p>
      <div className="mt-4 min-w-0">{children}</div>
    </div>
  );
}

export function ContentView({ codeSample }: { codeSample: ReactNode }) {
  const components = proseComponents;
  const {
    h1: H1,
    h2: H2,
    h3: H3,
    p: P,
    a: A,
    ul: Ul,
    ol: Ol,
    li: Li,
    blockquote: Blockquote,
    code: Code,
    PostImage,
  } = components;

  return (
    <div className="flex min-w-0 flex-col gap-8">
      <Specimen label="h1">
        <H1>Heading level 1</H1>
      </Specimen>
      <Specimen label="h2">
        <H2>Heading level 2</H2>
      </Specimen>
      <Specimen label="h3">
        <H3>Heading level 3</H3>
      </Specimen>
      <Specimen label="p">
        <P>
          Body paragraph with a <A href="#content">link</A>
          {", "}
          <strong>strong text</strong>
          {", and "}
          <em>emphasis.</em>
        </P>
      </Specimen>
      <Specimen label="ul">
        <Ul>
          <Li>List item</Li>
          <Li>Second list item</Li>
        </Ul>
      </Specimen>
      <Specimen label="ol">
        <Ol>
          <Li>Ordered list item</Li>
          <Li>Second ordered list item</Li>
        </Ol>
      </Specimen>
      <Specimen label="blockquote">
        <Blockquote>
          <P>Blockquote</P>
        </Blockquote>
      </Specimen>
      <Specimen label="code">
        <P>
          Paragraph with inline <Code>inline code</Code>.
        </P>
      </Specimen>
      <Specimen label="pre">{codeSample}</Specimen>
      <Specimen label="image">
        <PostImage
          src="/images/design-system/article-image.png"
          alt="Article image"
        />
      </Specimen>
    </div>
  );
}
