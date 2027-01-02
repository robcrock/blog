import type { ComponentProps } from "react";

import { cn } from "@/design-system/cn";

/**
 * Page width for posts, craft, lab, and projects. Call sites may set
 * a narrower max width. Page padding stays on a wrapper. The root layout
 * stays `max-w-6xl`.
 *
 * @systomic-allow className w-full max-w-2xl min-w-0 md:w-auto md:flex-1
 * @systomic-allow style none
 */
export function Container({
  children,
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div className={cn("mx-auto max-w-7xl", className)} {...props}>
      {children}
    </div>
  );
}
