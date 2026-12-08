import { cn } from "@/shared/lib/utils";

import { radiusTokens, shadowTokens } from "./tokens";

export function RadiusAndShadow() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Radius</h3>
        <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
          {radiusTokens.map((token) => (
            <li key={token.name}>
              <div
                aria-hidden="true"
                className={cn("bg-foreground size-16", token.className)}
              />
              <p className="text-muted-foreground mt-2 font-mono text-xs">
                <span className="block">{token.name}</span>
                <span className="block">{token.value}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Shadow</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {shadowTokens.map((token) => (
            <li key={token.name}>
              <div className="bg-primary-foreground inline-block p-6">
                <div
                  aria-hidden="true"
                  className={cn(
                    "bg-primary-foreground h-16 w-40",
                    token.className
                  )}
                />
              </div>
              <p className="text-muted-foreground mt-2 font-mono text-xs">
                <span className="block">{token.name}</span>
                <span className="block">{token.value}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
