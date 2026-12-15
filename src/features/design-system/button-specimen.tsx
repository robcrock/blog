import { Button } from "@/design-system/components/button";
import { ArrowUpRight } from "lucide-react";

import { buttonSizeNames, buttonVariantNames } from "./tokens";
import { buttonUsage, UsageNotes } from "./usage-notes";

function Label({ name }: { name: string }) {
  return <p className="text-muted-foreground mt-2 font-mono text-xs">{name}</p>;
}

export function ButtonSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={buttonUsage} />
      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Variant</h3>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-6">
          {buttonVariantNames.map((variant) => (
            <li key={variant}>
              <Button type="button" variant={variant}>
                Button
              </Button>
              <Label name={variant} />
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Size</h3>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-6">
          {buttonSizeNames.map((size) => (
            <li key={size}>
              <Button
                type="button"
                size={size}
                aria-label={size === "icon" ? "Icon" : undefined}
              >
                {size === "icon" ? (
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                ) : (
                  "Button"
                )}
              </Button>
              <Label name={size} />
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Disabled</h3>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-6">
          <li>
            <Button type="button" disabled>
              Button
            </Button>
            <Label name="disabled" />
          </li>
        </ul>
      </div>
    </div>
  );
}
