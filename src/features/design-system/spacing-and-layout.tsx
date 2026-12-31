import { cn } from "@/design-system/cn";
import {
  scaleGroupExemptions,
  spacingExceptions,
} from "@/design-system/spacing";

import {
  breakpoints,
  contentWidths,
  headerSpacers,
  pageGutter,
  readingMeasure,
  spacingScale,
  spacingUnit,
} from "./spacing-tokens";
import { spacingUsage, UsageNotes } from "./usage-notes";

export function SpacingAndLayout() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={spacingUsage} />
      <div>
        <h3 className="text-muted-foreground text-label font-mono">Scale</h3>
        <p className="text-muted-foreground text-label mt-4 font-mono">
          {`${spacingUnit.name} ${spacingUnit.label}`}
        </p>
        <ul className="scrollbar-thumb-muted-foreground [&::-webkit-scrollbar-thumb]:bg-muted-foreground mt-4 flex scrollbar-thin scrollbar-track-transparent flex-col gap-2 overflow-x-auto [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full">
          {spacingScale.map((step) => (
            <li key={step.name} className="flex items-center gap-2">
              <div
                aria-hidden="true"
                className={cn("bg-foreground h-4 shrink-0", step.widthClass)}
              />
              <p className="text-muted-foreground text-label font-mono whitespace-nowrap">
                {step.name} {step.label}
                {step.role === "reset" ? " reset" : ""}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground text-label font-mono">
          Exception
        </h3>
        <ul className="mt-4 flex flex-col gap-2">
          {spacingExceptions.map((exception) => (
            <li key={`${exception.className}-${exception.where}`}>
              <p className="text-label font-mono">{exception.className}</p>
              <p className="text-muted-foreground text-ui mt-1">
                {exception.where}. {exception.reason}
              </p>
            </li>
          ))}
          {scaleGroupExemptions.map((group) => (
            <li key={group.path}>
              <p className="text-label font-mono">{group.path}</p>
              <p className="text-muted-foreground text-ui mt-1">
                {group.where}. {group.reason}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground text-label font-mono">Width</h3>
        <ul className="mt-4 flex flex-col gap-8">
          {[
            ...contentWidths.map((width) => ({
              name: width.name,
              className: width.className,
              px: width.px,
              where: width.where,
              share: width.share,
            })),
            {
              name: readingMeasure.name,
              className: readingMeasure.track,
              px: readingMeasure.px,
              where: readingMeasure.where,
              share: readingMeasure.share,
            },
          ].map((width) => (
            <li key={width.name}>
              <div
                aria-hidden="true"
                className="bg-foreground h-4"
                style={{ width: width.share }}
              />
              <p className="text-label mt-2 font-mono">{width.name}</p>
              <p className="text-muted-foreground text-label mt-2 font-mono">
                <span className="block">{width.className}</span>
                <span className="block">{width.px}</span>
                <span className="block">{width.where}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground text-label font-mono">
          Breakpoint
        </h3>
        <ul className="mt-4 flex flex-col gap-8">
          {breakpoints.map((breakpoint) => (
            <li key={breakpoint.name}>
              <p className="text-label font-mono">{breakpoint.token}</p>
              <p className="text-muted-foreground text-label mt-2 font-mono">
                {breakpoint.label}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground text-label font-mono">Gutter</h3>
        <div className="border-border mt-4 border">
          <div className={pageGutter.className}>
            <div className="bg-muted py-2">
              <p className="text-muted-foreground text-label text-center font-mono">
                {pageGutter.className} {pageGutter.label}
              </p>
            </div>
          </div>
        </div>
        <p className="text-muted-foreground text-label mt-2 font-mono">
          {pageGutter.where}
        </p>
      </div>

      <div>
        <h3 className="text-muted-foreground text-label font-mono">Header</h3>
        <ul className="mt-4 flex flex-col gap-8">
          {headerSpacers.map((spacer) => (
            <li key={spacer.className}>
              <div
                aria-hidden="true"
                className={cn("bg-muted w-full", spacer.barClass)}
              />
              <p className="text-muted-foreground text-label mt-2 font-mono">
                <span className="block">{spacer.className}</span>
                <span className="block">{spacer.label}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
