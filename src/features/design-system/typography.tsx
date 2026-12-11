import { cn } from "@/shared/lib/utils";

import { fontFamilies, fontWeights, textSizes, trackingSteps } from "./tokens";
import { typographyUsage, UsageNotes } from "./usage-notes";

const sentence = "The quick brown fox";

export function Typography() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={typographyUsage} />
      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Family</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {fontFamilies.map((font) => (
            <li key={font.name}>
              <p className={cn("text-2xl", font.className)}>{sentence}</p>
              <p className="text-muted-foreground mt-2 font-mono text-xs">
                {font.name}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Size</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {textSizes.map((step) => (
            <li key={step.name}>
              <p className={step.name}>Aa</p>
              <p className="text-muted-foreground mt-2 font-mono text-xs">
                {step.name} {step.size}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Tracking</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {trackingSteps.map((step) => (
            <li key={step.name}>
              <p className={cn("text-2xl", step.name)}>{sentence}</p>
              <p className="text-muted-foreground mt-2 font-mono text-xs">
                {step.name} {step.value}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Weight</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {fontWeights.map((step) => (
            <li key={step.name}>
              <p className={cn("text-2xl", step.name)}>{sentence}</p>
              <p className="text-muted-foreground mt-2 font-mono text-xs">
                {step.name} {step.value}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
