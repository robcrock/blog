import { cn } from "@/design-system/cn";

import { fontFamilies, fontWeights, typeRoles } from "./tokens";
import { typographyUsage, UsageNotes } from "./usage-notes";

const sentence = "The quick brown fox";

export function Typography() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={typographyUsage} />
      <div>
        <h3 className="text-muted-foreground font-mono text-label">Family</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {fontFamilies.map((font) => (
            <li key={font.name}>
              <p className={cn("text-heading", font.className)}>{sentence}</p>
              <p className="text-muted-foreground mt-2 font-mono text-label">
                {font.name}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-label">Role</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {typeRoles.map((role) => (
            <li key={role.name}>
              <p className={role.name}>{sentence}</p>
              <p className="text-muted-foreground mt-2 font-mono text-label">
                {role.name} {role.size} / {role.lineHeight}
                {role.letterSpacing !== "0" ? ` / ${role.letterSpacing}` : ""}
              </p>
              <p className="text-muted-foreground mt-1 text-ui">{role.use}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-label">Weight</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {fontWeights.map((step) => (
            <li key={step.name}>
              <p className={cn("text-heading", step.name)}>{sentence}</p>
              <p className="text-muted-foreground mt-2 font-mono text-label">
                {step.name} {step.value}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
