"use client";

import { cn } from "@/shared/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { designSystemPages } from "./catalog";

const linkClass =
  "rounded text-sm font-medium transition-colors duration-200 hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary";

export function DesignSystemNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Design system"
      className="mb-8 md:sticky md:top-24 md:mb-0 md:w-40 md:shrink-0 md:self-start"
    >
      <ul className="flex flex-wrap gap-x-4 gap-y-2 md:flex-col md:gap-2">
        {designSystemPages.map((page) => {
          const active = pathname === page.path;
          return (
            <li key={page.path}>
              <Link
                href={page.path}
                aria-current={active ? "page" : undefined}
                className={cn(
                  linkClass,
                  active ? "text-primary" : "text-muted-foreground"
                )}
              >
                {page.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
