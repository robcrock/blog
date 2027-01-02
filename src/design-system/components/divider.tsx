import type { ComponentProps } from "react";

import { cn } from "@/design-system/cn";

/**
 * A 1px rule. Call sites may stretch it (`flex-1`) or align it in a row
 * (`self-center`). Color and thickness stay on the component.
 *
 * @systomic-allow className flex-1 self-center
 * @systomic-allow style none
 */
function Divider({ className, ...props }: ComponentProps<"hr">) {
  return (
    <hr
      className={cn("h-px w-full shrink-0 border-0 bg-border", className)}
      {...props}
    />
  );
}

export { Divider };
