import { AspectRatio } from "@/design-system/components/aspect-ratio";

import { kitchenCopy } from "./kitchen-content";
import { aspectRatioUsage, UsageNotes } from "./usage-notes";

export function AspectRatioSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={aspectRatioUsage} />
      <div className="max-w-2xl">
        <AspectRatio ratio={16 / 9}>
          <div className="bg-muted text-muted-foreground flex h-full items-center justify-center text-ui">
            {kitchenCopy.frame}
          </div>
        </AspectRatio>
      </div>
    </div>
  );
}
