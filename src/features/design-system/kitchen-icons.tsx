import { Logo } from "@/design-system/components/logo";
import { renderSocialIcon } from "@/design-system/social-icons";
import { SOCIAL_LINKS } from "@/design-system/social-links";

import { CellLabel } from "./kitchen-measure";

export function KitchenIcons() {
  return (
    <div className="border-border grid border sm:grid-cols-2 lg:grid-cols-5">
      <div className="border-border border-b p-4">
        <CellLabel>Logo</CellLabel>
        <div className="mt-4">
          <Logo />
        </div>
      </div>
      {SOCIAL_LINKS.map(({ icon }) => (
        <div key={icon} className="border-border border-b p-4">
          <CellLabel>{icon}</CellLabel>
          <div className="text-foreground mt-4 flex items-center gap-4">
            {renderSocialIcon({ iconName: icon, size: 20 })}
            {renderSocialIcon({ iconName: icon, size: 24 })}
          </div>
        </div>
      ))}
    </div>
  );
}
