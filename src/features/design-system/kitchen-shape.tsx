"use client";

import { useRef } from "react";

import { cn } from "@/design-system/cn";
import { Card } from "@/design-system/components/card";

import { kitchenCopy } from "./kitchen-content";
import {
  CellLabel,
  MeasuredLine,
  readShape,
  useMeasured,
  useThemeEpoch,
} from "./kitchen-measure";

const radii = [
  { name: "rounded-sm", className: "rounded-sm" },
  { name: "rounded-md", className: "rounded-md" },
  { name: "rounded", className: "rounded" },
  { name: "rounded-lg", className: "rounded-lg" },
  { name: "rounded-full", className: "rounded-full" },
] as const;

const shadows = [
  { name: "shadow-subtle", className: "shadow-subtle bg-card" },
  { name: "shadow-sm", className: "shadow-sm bg-card" },
  { name: "shadow-xs", className: "shadow-xs bg-background" },
] as const;

function RadiusBox({ name, className }: { name: string; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const epoch = useThemeEpoch();
  const reading = useMeasured(ref, readShape, epoch);

  return (
    <div className="border-border border-b p-4">
      <CellLabel>{name}</CellLabel>
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("bg-foreground mt-2 size-16", className)}
      />
      {reading ? (
        <MeasuredLine>{reading.borderRadius}</MeasuredLine>
      ) : (
        <MeasuredLine> </MeasuredLine>
      )}
    </div>
  );
}

function ShadowBox({ name, className }: { name: string; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const epoch = useThemeEpoch();
  const reading = useMeasured(ref, readShape, epoch);

  return (
    <div className="bg-background border-border border-b p-4">
      <CellLabel>{name}</CellLabel>
      <div
        ref={ref}
        aria-hidden="true"
        className={cn("mt-2 h-16 w-40", className)}
      />
      {reading ? (
        <MeasuredLine>{reading.boxShadow}</MeasuredLine>
      ) : (
        <MeasuredLine> </MeasuredLine>
      )}
    </div>
  );
}

function NestedShape() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const epoch = useThemeEpoch();
  const canvas = useMeasured(canvasRef, readShape, epoch);
  const tag = useMeasured(tagRef, readShape, epoch);

  return (
    <div className="bg-background border-border border p-4">
      <CellLabel>nested as in product</CellLabel>
      <div
        ref={canvasRef}
        className="border-border bg-card mt-4 overflow-hidden rounded-sm border"
      >
        <div className="bg-muted h-16" />
      </div>
      {canvas ? (
        <MeasuredLine>lab canvas {canvas.borderRadius}</MeasuredLine>
      ) : (
        <MeasuredLine> </MeasuredLine>
      )}
      <div className="mt-4">
        <Card className="w-full">
          <div className="p-4">
            <p className="text-body font-bold">
              {kitchenCopy.crafts.interactiveDotGrid.title}
            </p>
            <span
              ref={tagRef}
              className="bg-muted text-label text-muted-foreground mt-2 inline-flex rounded-full px-2 py-1 font-medium"
            >
              Cursor Interaction
            </span>
            {tag ? (
              <MeasuredLine>tag {tag.borderRadius}</MeasuredLine>
            ) : (
              <MeasuredLine> </MeasuredLine>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

export function KitchenShape() {
  return (
    <div className="flex flex-col gap-8">
      <div className="border-border grid border sm:grid-cols-2 lg:grid-cols-5">
        {radii.map((radius) => (
          <RadiusBox
            key={radius.name}
            name={radius.name}
            className={radius.className}
          />
        ))}
      </div>
      <NestedShape />
      <div className="border-border grid border sm:grid-cols-3">
        {shadows.map((shadow) => (
          <ShadowBox
            key={shadow.name}
            name={shadow.name}
            className={shadow.className}
          />
        ))}
      </div>
    </div>
  );
}
