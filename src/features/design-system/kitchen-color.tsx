"use client";

import { useRef } from "react";

import { cn } from "@/design-system/cn";

import { kitchenCopy } from "./kitchen-content";
import {
  CellLabel,
  formatHex,
  formatPx,
  formatRatio,
  MeasuredLine,
  parseCssColor,
  readContrast,
  useMeasured,
  useThemeEpoch,
} from "./kitchen-measure";

const surfaces = [
  { name: "background", className: "bg-background" },
  { name: "card", className: "bg-card" },
  { name: "muted", className: "bg-muted" },
] as const;

const textJobs = [
  {
    name: "foreground",
    className: "text-foreground",
    sentence: kitchenCopy.hidingScrollbars.title,
    surfaces: ["background", "card", "muted"] as const,
  },
  {
    name: "muted-foreground",
    className: "text-muted-foreground",
    sentence: kitchenCopy.hidingScrollbars.description,
    surfaces: ["background", "card", "muted"] as const,
  },
  {
    name: "link",
    className: "text-link",
    sentence: kitchenCopy.postsLead,
    surfaces: ["background", "card"] as const,
  },
] as const;

function ContrastSample({
  surfaceClass,
  textClass,
  sentence,
  label,
}: {
  surfaceClass: string;
  textClass: string;
  sentence: string;
  label: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const epoch = useThemeEpoch();
  const reading = useMeasured(ref, readContrast, epoch);

  return (
    <div className={cn("border-border border-b p-4", surfaceClass)}>
      <CellLabel>{label}</CellLabel>
      <p ref={ref} className={cn("text-body mt-2", textClass)}>
        {sentence}
      </p>
      {reading ? (
        <MeasuredLine>
          {reading.foregroundHex} on {reading.backgroundHex} ·{" "}
          {formatRatio(reading.ratio)} · {formatPx(reading.fontSizePx)}
          {reading.passes ? "" : ` · below ${reading.minimum}:1`}
        </MeasuredLine>
      ) : (
        <MeasuredLine> </MeasuredLine>
      )}
    </div>
  );
}

function Swatch({
  className,
  label,
  measure = "fill",
}: {
  className: string;
  label: string;
  measure?: "fill" | "border";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const epoch = useThemeEpoch();
  const reading = useMeasured(
    ref,
    (element) => {
      const style = getComputedStyle(element);
      if (measure === "border") {
        const border = parseCssColor(style.borderTopColor);
        const fill = parseCssColor(style.backgroundColor);
        return {
          hex: border ? formatHex(border) : style.borderTopColor,
          against: fill ? formatHex(fill) : style.backgroundColor,
        };
      }
      const fill = parseCssColor(style.backgroundColor);
      return {
        hex: fill ? formatHex(fill) : style.backgroundColor,
        against: "",
      };
    },
    epoch
  );

  return (
    <div className="border-border border-b p-4">
      <CellLabel>{label}</CellLabel>
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("mt-2 h-8 w-full", className)}
      />
      {reading ? (
        <MeasuredLine>
          {reading.hex}
          {reading.against ? ` on ${reading.against}` : ""}
        </MeasuredLine>
      ) : (
        <MeasuredLine> </MeasuredLine>
      )}
    </div>
  );
}

function NestedSurfaces() {
  return (
    <div className="bg-background border-border border p-4">
      <CellLabel>background</CellLabel>
      <p className="text-body text-foreground mt-2">{kitchenCopy.tagline}</p>
      <div className="bg-card border-border mt-4 border p-4">
        <CellLabel>card</CellLabel>
        <p className="text-body text-foreground mt-2">
          {kitchenCopy.crafts.interactiveDotGrid.title}
        </p>
        <div className="bg-muted mt-4 p-4">
          <CellLabel>muted</CellLabel>
          <p className="text-ui text-muted-foreground mt-2">
            {kitchenCopy.crafts.interactiveDotGrid.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function FillSample({
  className,
  textClass,
  sentence,
  label,
}: {
  className: string;
  textClass: string;
  sentence: string;
  label: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const epoch = useThemeEpoch();
  const reading = useMeasured(ref, readContrast, epoch);

  return (
    <div className={cn("border-border border-b p-4", className)}>
      <CellLabel>{label}</CellLabel>
      <p ref={ref} className={cn("text-body mt-2", textClass)}>
        {sentence}
      </p>
      {reading ? (
        <MeasuredLine>
          {reading.foregroundHex} on {reading.backgroundHex} ·{" "}
          {formatRatio(reading.ratio)}
          {reading.passes ? "" : ` · below ${reading.minimum}:1`}
        </MeasuredLine>
      ) : (
        <MeasuredLine> </MeasuredLine>
      )}
    </div>
  );
}

export function KitchenColor() {
  return (
    <div className="flex flex-col gap-8">
      <NestedSurfaces />

      <div className="border-border border">
        {textJobs.flatMap((job) =>
          job.surfaces.map((surface) => {
            const surfaceClass =
              surfaces.find((item) => item.name === surface)?.className ??
              "bg-background";
            return (
              <ContrastSample
                key={`${job.name}-${surface}`}
                surfaceClass={surfaceClass}
                textClass={job.className}
                sentence={job.sentence}
                label={`${job.name} on ${surface}`}
              />
            );
          })
        )}
        <ContrastSample
          surfaceClass="bg-background"
          textClass="text-primary"
          sentence={kitchenCopy.tagline}
          label="primary as text on background"
        />
        <ContrastSample
          surfaceClass="bg-card"
          textClass="text-primary"
          sentence={kitchenCopy.crafts.proximityReveal.title}
          label="primary as text on card"
        />
        <FillSample
          className="bg-primary"
          textClass="text-primary-foreground"
          sentence={kitchenCopy.seeAll}
          label="primary-foreground on primary fill"
        />
        <FillSample
          className="bg-link"
          textClass="text-primary-foreground"
          sentence={kitchenCopy.hidingScrollbars.title}
          label="primary-foreground on link fill"
        />
        <FillSample
          className="bg-background"
          textClass="text-link"
          sentence={kitchenCopy.hidingScrollbars.title}
          label="link as text on background"
        />
      </div>

      <div className="grid gap-0 sm:grid-cols-3">
        {surfaces.map((surface) => (
          <div key={surface.name} className={cn("p-4", surface.className)}>
            <CellLabel>border on {surface.name}</CellLabel>
            <Swatch
              className={cn("border-border border", surface.className)}
              label={`border · ${surface.name}`}
              measure="border"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
