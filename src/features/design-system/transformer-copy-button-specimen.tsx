import { TransformerCopyButton } from "@/design-system/components/transformer-copy-button";

import { transformerCopyButtonUsage, UsageNotes } from "./usage-notes";

export function TransformerCopyButtonSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={transformerCopyButtonUsage} />
      <div className="relative h-24 w-80">
        <pre data-raw-code="const answer = 42;">
          <code>const answer = 42;</code>
        </pre>
        <TransformerCopyButton />
      </div>
    </div>
  );
}
