import { Card } from "@/design-system/components/card";

import { cardInteractions } from "./tokens";
import { cardUsage, UsageNotes } from "./usage-notes";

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

export function CardSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={cardUsage} />
      <ul className="flex flex-col gap-6">
        {cardInteractions.map((interaction) => {
          const sample = cardSamples[interaction];
          return (
            <li key={interaction} className="min-w-0">
              <Card interaction={interaction} className="w-full">
                <div className="space-y-1.5 p-4">
                  <h3 className="text-foreground text-base font-semibold tracking-tight">
                    {sample.title}
                  </h3>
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
  );
}
