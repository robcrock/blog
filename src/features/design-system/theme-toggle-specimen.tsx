import { ThemeToggle } from "@/design-system/components/theme-toggle";

import { themeToggleUsage, UsageNotes } from "./usage-notes";

export function ThemeToggleSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={themeToggleUsage} />
      <ThemeToggle />
    </div>
  );
}
