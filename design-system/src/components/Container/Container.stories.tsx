import preview from "../../../.storybook/preview";
import { Container } from "./Container";

const meta = preview.meta({
  title: "Layout/Container",
  component: Container,
  tags: ["autodocs"],
});

export const Default = meta.story({
  render: () => (
    <Container className="border-border border border-dashed p-6">
      <p className="text-muted-foreground text-sm">
        max-w-[80rem] page container
      </p>
    </Container>
  ),
});
