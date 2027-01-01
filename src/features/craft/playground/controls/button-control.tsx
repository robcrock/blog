// src/components/playground/controls/ButtonControl.tsx
"use client";

import { cn } from "@/design-system/cn";

import { ButtonControlProps } from "../types";

export function ButtonControl({
  label,
  onClick,
  variant = "primary",
}: ButtonControlProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded font-medium text-ui",
        "transition-all duration-200",
        "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2",
        variant === "primary" && [
          "bg-primary text-primary-foreground",
          "hover:bg-primary-hover",
          "focus-visible:ring-primary",
        ],
        variant === "secondary" && [
          "bg-muted text-foreground",
          "hover:bg-muted/80",
          "focus-visible:ring-primary",
        ]
      )}
    >
      {label}
    </button>
  );
}
