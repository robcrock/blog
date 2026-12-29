import { Button } from "@/design-system/components/button";
import { ArrowUpRight } from "lucide-react";

import { buttonSizeNames, buttonVariantNames } from "./tokens";
import { buttonUsage, UsageNotes } from "./usage-notes";

function Label({ name }: { name: string }) {
  return <p className="text-muted-foreground mt-2 font-mono text-label">{name}</p>;
}

export function ButtonSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={buttonUsage} />
      <div>
        <h3 className="text-muted-foreground font-mono text-label">Variant</h3>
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
        <h3 className="text-muted-foreground font-mono text-label">Size</h3>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-6">
          {buttonSizeNames.map((size) => (
            <li key={size}>
              {size === "icon" ? (
                <Button type="button" size="icon" aria-label="Icon">
                  <ArrowUpRight
                    aria-hidden="true"
                    size={20}
                    className="size-5"
                  />
                </Button>
              ) : size === "icon-lg" ? (
                <Button type="button" size="icon-lg" aria-label="Icon large">
                  <ArrowUpRight
                    aria-hidden="true"
                    size={24}
                    className="size-6"
                  />
                </Button>
              ) : (
                <Button type="button" size={size}>
                  Button
                </Button>
              )}
              <Label name={size} />
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-label">Disabled</h3>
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
