import { Prose, proseComponents } from "@/design-system/components/prose";

import { proseUsage, UsageNotes } from "./usage-notes";

const {
  h1: H1,
  h2: H2,
  p: P,
  a: A,
  ul: Ul,
  li: Li,
  code: Code,
} = proseComponents;

export function ProseSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={proseUsage} />
      <Prose>
        <H1>Heading level 1</H1>
        <H2>Heading level 2</H2>
        <P>
          Body paragraph with a <A href="#prose">link</A>,{" "}
          <strong>strong text</strong>, and <em>emphasis.</em>
        </P>
        <Ul>
          <Li>List item</Li>
          <Li>Second list item</Li>
        </Ul>
        <P>
          Paragraph with inline <Code>inline code</Code>.
        </P>
      </Prose>
    </div>
  );
}
