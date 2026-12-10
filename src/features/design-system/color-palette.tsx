import { cn } from "@/shared/lib/utils";

import { colorGroups } from "./tokens";

export function ColorPalette() {
  return (
    <div className="flex flex-col gap-8">
      {colorGroups.map((group) => (
        <div key={group.title}>
          <h3 className="text-muted-foreground font-mono text-xs">
            {group.title}
          </h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
            {group.tokens.map((token) => (
              <li key={token.name}>
                <div
                  aria-hidden="true"
                  className={cn(
                    "border-border h-14 rounded-md border",
                    token.className
                  )}
                />
                <p className="text-muted-foreground mt-2 font-mono text-xs">
                  {token.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
