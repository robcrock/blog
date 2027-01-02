import { Container } from "@/design-system/components/container";

import { containerUsage, UsageNotes } from "./usage-notes";

export function ContainerSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={containerUsage} />
      <Container className="w-full">
        <p className="text-body">Page content sits in this column.</p>
      </Container>
    </div>
  );
}
