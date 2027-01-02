import { Logo } from "@/design-system/components/logo";

import { logoUsage, UsageNotes } from "./usage-notes";

export function LogoComponentsSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={logoUsage} />
      <Logo />
    </div>
  );
}
