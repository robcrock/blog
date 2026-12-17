import * as React from "react";

import { cn } from "@/design-system/cn";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded text-sm font-medium transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 ring-offset-1 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:ring-primary",
        destructive:
          "bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive",
        outline:
          "border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground focus-visible:ring-primary",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80 focus-visible:ring-primary",
        ghost:
          "text-muted-foreground hover:bg-accent hover:text-accent-foreground focus-visible:ring-primary",
        link: "text-link underline-offset-4 hover:underline focus-visible:ring-primary",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-10 px-8 text-base",
        icon: "h-9 w-9",
        "icon-lg": "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  render?: React.ReactElement;
}

/**
 * `size="icon"` takes a 20px icon. `size="icon-lg"` takes a 24px icon.
 * Call sites may place the button (`placement`) and mark it `group` for
 * `group-hover` on the icon. Color, height, and padding stay on `variant` and `size`.
 *
 * @systomic-icons when:size=icon size=20
 * @systomic-icons when:size=icon-lg size=24
 * @systomic-allow className placement group
 * @systomic-allow style none
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, render, children, tabIndex, ...props }, ref) => {
    const buttonClassName = cn(buttonVariants({ variant, size, className }));

    if (render) {
      const renderProps = render.props as {
        className?: string;
        children?: React.ReactNode;
      };
      // Attach the forwarded ref in JSX. cloneElement would hand the ref
      // object to a function during render, which react-hooks/refs rejects.
      const Rendered = render.type as React.ElementType;

      return (
        <Rendered
          {...renderProps}
          {...props}
          className={cn(buttonClassName, renderProps.className)}
          ref={ref}
          // Ensure the element is focusable - Links should have tabIndex 0 by default
          // but we explicitly set it to ensure proper tab order
          tabIndex={tabIndex !== undefined ? tabIndex : 0}
        >
          {children || renderProps.children}
        </Rendered>
      );
    }

    return (
      <button
        className={buttonClassName}
        ref={ref}
        tabIndex={tabIndex}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
