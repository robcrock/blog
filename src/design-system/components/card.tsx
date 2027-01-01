import * as React from "react";

import { cn } from "@/design-system/cn";
import { cva, type VariantProps } from "class-variance-authority";

const cardVariants = cva(
  "rounded border border-border bg-card text-foreground shadow-subtle",
  {
    variants: {
      interaction: {
        none: "",
        hover:
          "overflow-hidden ring-2 ring-transparent transition-shadow duration-(--duration-hover) ease-(--ease-hover) focus-within:ring-primary hover:ring-primary",
        hoverShadow:
          "overflow-hidden ring-2 ring-transparent transition-shadow duration-(--duration-hover) ease-(--ease-hover) focus-within:ring-primary hover:ring-primary",
      },
    },
    defaultVariants: {
      interaction: "none",
    },
  }
);

/**
 * Call sites may set width (`w-*`) and mark the card `group` or `group/<name>`
 * so a descendant can use `group-hover`. Project cards pass `group/card`.
 * The image story passes `overflow-hidden` so a full-bleed image clips to the
 * radius; `hover` and `hoverShadow` already include that clip.
 * Color, radius, border, and shadow stay on the component. `style` is not accepted.
 *
 * @systomic-allow className w-* group group/* overflow-hidden
 * @systomic-allow style none
 */
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof cardVariants>
>(({ className, interaction, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(cardVariants({ interaction, className }))}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-2 p-4", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-lead font-bold",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-ui text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-4 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

/**
 * Call sites may set `gap-*` between footer actions. Padding stays on the
 * component. `style` is not accepted.
 *
 * @systomic-allow className gap-*
 * @systomic-allow style none
 */
const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-4 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
};
