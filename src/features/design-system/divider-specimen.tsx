import { Divider } from "@/design-system/components/divider";

import { dividerUsage, UsageNotes } from "./usage-notes";

export function DividerSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={dividerUsage} />
      <div className="flex max-w-2xl flex-col gap-4">
        <p className="text-ui text-muted-foreground">Above the rule</p>
        <Divider />
        <p className="text-ui text-muted-foreground">Below the rule</p>
      </div>
      <div className="flex max-w-2xl items-center gap-4">
        <span className="text-lead whitespace-nowrap">Section</span>
        <Divider className="flex-1" />
        <span className="text-ui text-muted-foreground">More</span>
      </div>
    </div>
  );
}
