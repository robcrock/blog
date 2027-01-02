import { SiteFooter } from "@/design-system/components/site-footer";
import type { SocialLink } from "@/design-system/social-icons";

import { siteFooterUsage, UsageNotes } from "./usage-notes";

const placeholderLinks: SocialLink[] = [
  { label: "Link", href: "#", icon: "GitHub" },
];

export function SiteFooterSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={siteFooterUsage} />
      <SiteFooter links={placeholderLinks} />
    </div>
  );
}
