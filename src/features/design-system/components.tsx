import { Button } from "@/shared/components/button";
import { Card } from "@/shared/components/card";
import { ArrowUpRight } from "lucide-react";

import {
  buttonSizeNames,
  buttonVariantNames,
  cardInteractions,
} from "./tokens";

const cardSamples = {
  none: {
    title: "Notes",
    description: "Three things to come back to later.",
  },
  hover: {
    title: "Ripple",
    description: "A click expands from the pointer.",
  },
  hoverShadow: {
    title: "Bookmark",
    description: "A product page with a feature list and an FAQ.",
  },
} as const satisfies Record<
  (typeof cardInteractions)[number],
  { title: string; description: string }
>;

function Label({ name }: { name: string }) {
  return <p className="text-muted-foreground mt-2 font-mono text-xs">{name}</p>;
}

export function Components() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Button</h3>
        <div className="mt-4 flex flex-col gap-8">
          <div>
            <h4 className="text-muted-foreground font-mono text-xs">Variant</h4>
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
            <h4 className="text-muted-foreground font-mono text-xs">Size</h4>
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
            <h4 className="text-muted-foreground font-mono text-xs">
              Disabled
            </h4>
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
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Card</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {cardInteractions.map((interaction) => {
            const sample = cardSamples[interaction];
            return (
              <li key={interaction} className="min-w-0">
                <Card interaction={interaction} className="w-full">
                  <div className="space-y-1.5 p-4">
                    <h4 className="text-foreground text-base font-semibold tracking-tight">
                      {sample.title}
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {sample.description}
                    </p>
                  </div>
                </Card>
                <Label name={interaction} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
