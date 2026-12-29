import { cn } from "@/design-system/cn";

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
        <h3 className="text-muted-foreground font-mono text-label">Scale</h3>
        <p className="text-muted-foreground mt-4 font-mono text-label">
          {`${spacingUnit.name} ${spacingUnit.label}`}
        </p>
        <ul className="mt-4 flex flex-col gap-3 overflow-x-auto scrollbar-thin scrollbar-thumb-muted-foreground scrollbar-track-transparent [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-muted-foreground">
          {spacingScale.map((step) => (
            <li key={step.name} className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className={cn("bg-foreground h-4 shrink-0", step.widthClass)}
              />
              <p className="text-muted-foreground font-mono text-label whitespace-nowrap">
                {step.name} {step.label}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-label">Width</h3>
        <ul className="mt-4 flex flex-col gap-6">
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
              <p className="mt-2 font-mono text-label">{width.name}</p>
              <p className="text-muted-foreground mt-2 font-mono text-label">
                <span className="block">{width.className}</span>
                <span className="block">{width.px}</span>
                <span className="block">{width.where}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-label">Breakpoint</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {breakpoints.map((breakpoint) => (
            <li key={breakpoint.name}>
              <p className="font-mono text-label">{breakpoint.token}</p>
              <p className="text-muted-foreground mt-2 font-mono text-label">
                {breakpoint.label}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-label">Gutter</h3>
        <div className="border-border mt-4 border">
          <div className={pageGutter.className}>
            <div className="bg-muted py-3">
              <p className="text-muted-foreground text-center font-mono text-label">
                {pageGutter.className} {pageGutter.label}
              </p>
            </div>
          </div>
        </div>
        <p className="text-muted-foreground mt-2 font-mono text-label">
          {pageGutter.where}
        </p>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-label">Header</h3>
        <ul className="mt-4 flex flex-col gap-6">
          {headerSpacers.map((spacer) => (
            <li key={spacer.className}>
              <div
                aria-hidden="true"
                className={cn("bg-muted w-full", spacer.barClass)}
              />
              <p className="text-muted-foreground mt-2 font-mono text-label">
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
