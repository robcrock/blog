import { SiteHeader } from "@/design-system/components/site-header";
import type { SocialLink } from "@/design-system/social-icons";

import { siteHeaderUsage, UsageNotes } from "./usage-notes";

const placeholderLinks: SocialLink[] = [
  { label: "Link", href: "#", icon: "GitHub" },
];

export function SiteHeaderSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={siteHeaderUsage} />
      <div
        className="border-border relative h-21 overflow-hidden border"
        style={{ transform: "translateZ(0)" }}
      >
        <SiteHeader links={placeholderLinks} />
      </div>
    </div>
  );
}
