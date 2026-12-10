import { cn } from "@/shared/lib/utils";

import {
  breakpoints,
  contentWidths,
  headerSpacers,
  pageGutter,
  readingMeasure,
  spacingScale,
  spacingUnit,
} from "./spacing-tokens";

export function SpacingAndLayout() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Scale</h3>
        <p className="text-muted-foreground mt-4 font-mono text-xs">
          {`${spacingUnit.name} ${spacingUnit.label}`}
        </p>
        <ul className="mt-4 flex flex-col gap-3 overflow-x-auto">
          {spacingScale.map((step) => (
            <li key={step.name} className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className={cn("bg-foreground h-4 shrink-0", step.widthClass)}
              />
              <p className="text-muted-foreground font-mono text-xs whitespace-nowrap">
                {step.name} {step.label}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Width</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {contentWidths.map((width) => (
            <li key={width.name}>
              <p className="font-mono text-xs">{width.name}</p>
              <p className="text-muted-foreground mt-2 font-mono text-xs">
                <span className="block">{width.className}</span>
                <span className="block">{width.label}</span>
                <span className="block">{width.where}</span>
              </p>
            </li>
          ))}
          <li>
            <p className="font-mono text-xs">{readingMeasure.name}</p>
            <p className="text-muted-foreground mt-2 font-mono text-xs">
              <span className="block">{readingMeasure.track}</span>
              <span className="block">{readingMeasure.where}</span>
            </p>
          </li>
        </ul>
        <div
          className={cn(
            "border-border mt-6 rounded-md border py-4",
            pageGutter.className
          )}
        >
          <p className="text-muted-foreground font-mono text-xs">
            {pageGutter.className} {pageGutter.label}
          </p>
          {headerSpacers.slice(0, 1).map((spacer) => (
            <div key={spacer.className} className="mt-3">
              <div
                aria-hidden="true"
                className={cn("bg-muted w-full", spacer.barClass)}
              />
              <p className="text-muted-foreground mt-2 font-mono text-xs">
                {spacer.className} {spacer.label}
              </p>
            </div>
          ))}
          <ul className="border-border mt-4 flex flex-col gap-2 border border-dashed p-4">
            {contentWidths.map((width) => (
              <li
                key={width.name}
                className="text-muted-foreground font-mono text-xs"
              >
                {width.name} {width.className} {width.label}
              </li>
            ))}
            <li className="text-muted-foreground font-mono text-xs">
              {readingMeasure.name} {readingMeasure.track}
            </li>
          </ul>
        </div>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Breakpoint</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {breakpoints.map((breakpoint) => (
            <li key={breakpoint.name}>
              <p className="font-mono text-xs">{breakpoint.token}</p>
              <p className="text-muted-foreground mt-2 font-mono text-xs">
                {breakpoint.label}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Gutter</h3>
        <div className="border-border mt-4 border">
          <div className={pageGutter.className}>
            <div className="bg-muted py-3">
              <p className="text-muted-foreground text-center font-mono text-xs">
                {pageGutter.className} {pageGutter.label}
              </p>
            </div>
          </div>
        </div>
        <p className="text-muted-foreground mt-2 font-mono text-xs">
          {pageGutter.where}
        </p>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Header</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {headerSpacers.map((spacer) => (
            <li key={spacer.className}>
              <div
                aria-hidden="true"
                className={cn("bg-muted w-full", spacer.barClass)}
              />
              <p className="text-muted-foreground mt-2 font-mono text-xs">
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
