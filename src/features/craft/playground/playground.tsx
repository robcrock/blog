// src/components/playground/Playground.tsx
"use client";

import { cn } from "@/design-system/cn";

import { PlaygroundProps } from "./types";

export function Playground({
  title,
  description,
  headingLevel = "h3",
  className = "",
  children,
  allowOverflow = false,
}: PlaygroundProps) {
  const Heading = headingLevel;

  return (
    // Spans full grid width for visual impact
    <div
      className={cn(
        "col-span-3 col-start-1 my-8",
        allowOverflow ? "overflow-visible" : "overflow-hidden",
        "rounded-lg border border-border",
        "bg-background",
        className
      )}
    >
      {title && (
        <div className="px-8 py-4 border-b border-border">
          <Heading className="text-subheading mb-1 font-bold">{title}</Heading>
          {description && (
            <p className="text-ui text-muted-foreground">{description}</p>
          )}
        </div>
      )}
      <div className="p-8">{children}</div>
    </div>
  );
}
