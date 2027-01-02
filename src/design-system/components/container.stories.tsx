import preview from "../../../.storybook/preview";
import { Container } from "./container";

const meta = preview.meta({
  component: Container,
  parameters: {
    layout: "padded",
  },
});

export const Default = meta.story({
  render: () => (
    <Container>
      <p className="text-body">Page content sits in this column.</p>
    </Container>
  ),
});
