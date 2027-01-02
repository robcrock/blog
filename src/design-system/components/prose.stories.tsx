import { expect } from "storybook/test";

import preview from "../../../.storybook/preview";

// The MDX map imports next/image, which reads process.env while the module loads.
if (typeof globalThis.process === "undefined") {
  globalThis.process = { env: {} } as never;
}

const { Prose, proseComponents } = await import("./prose");
const {
  h1: H1,
  h2: H2,
  p: P,
  a: A,
  ul: Ul,
  li: Li,
  code: Code,
} = proseComponents;

const meta = preview.meta({
  component: Prose,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  render: () => (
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
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", { level: 1, name: "Heading level 1" })
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Heading level 2" })
    ).toBeVisible();
    await expect(canvas.getByRole("link", { name: "link" })).toHaveAttribute(
      "href",
      "#prose"
    );
    await expect(canvas.getByText("List item")).toBeVisible();
    await expect(canvas.getByText("inline code")).toBeVisible();
  },
});
