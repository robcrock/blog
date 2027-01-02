import { SiteFooter } from "@/design-system/components/site-footer";

import { siteFooterUsage, UsageNotes } from "./usage-notes";

export function SiteFooterSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={siteFooterUsage} />
      <SiteFooter />
    </div>
  );
}
