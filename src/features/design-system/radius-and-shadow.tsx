import { cn } from "@/design-system/cn";

import { radiusTokens, shadowTokens } from "./tokens";

export function RadiusAndShadow() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="text-muted-foreground font-mono text-label">Radius</h3>
        <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
          {radiusTokens.map((token) => (
            <li key={token.name}>
              <div
                aria-hidden="true"
                className={cn("bg-foreground size-16", token.className)}
              />
              <p className="text-muted-foreground mt-2 font-mono text-label">
                <span className="block">{token.name}</span>
                <span className="block">{token.value}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-label">Shadow</h3>
        <ul className="mt-4 flex flex-col gap-8">
          {shadowTokens.map((token) => (
            <li key={token.name}>
              <div
                aria-hidden="true"
                className={cn("bg-card h-16 w-40", token.className)}
              />
              <p className="text-muted-foreground mt-2 font-mono text-label">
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
