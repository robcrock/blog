import { SiteHeader } from "@/design-system/components/site-header";

import { siteHeaderUsage, UsageNotes } from "./usage-notes";

export function SiteHeaderSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={siteHeaderUsage} />
      <div className="border-border overflow-hidden border">
        <SiteHeader placement="static" />
      </div>
    </div>
  );
}
