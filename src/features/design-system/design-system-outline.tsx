"use client";

import { useEffect, useState } from "react";

import { cn } from "@/shared/lib/utils";
import { usePathname } from "next/navigation";

import { designSystemPages } from "./catalog";

// Same offset as `scroll-mt-28` on each section (7rem).
const ACTIVATION_LINE = 112;

const linkClass =
  "block rounded text-sm transition-colors duration-200 hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary";

function activeSection(ids: readonly string[]) {
  const atBottom =
    window.scrollY > 0 &&
    window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;
  if (atBottom) return ids.at(-1) ?? null;

  let current = ids[0] ?? null;
  for (const id of ids) {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top <= ACTIVATION_LINE) current = id;
  }
  return current;
}

function useActiveSection(idKey: string) {
  const [activeId, setActiveId] = useState<string | null>(
    idKey.split(" ")[0] || null
  );

  useEffect(() => {
    const ids = idKey ? idKey.split(" ") : [];
    if (ids.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const next = activeSection(ids);
      if (next) setActiveId((current) => (current === next ? current : next));
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [idKey]);

  return activeId;
}

export function DesignSystemOutline() {
  const pathname = usePathname();
  const page = designSystemPages.find((item) => item.path === pathname);
  const sections = page?.sections ?? [];
  const activeId = useActiveSection(
    sections.map((section) => section.id).join(" ")
  );

  if (sections.length === 0) {
    return <div className="hidden w-44 shrink-0 lg:block" />;
  }

  return (
    <nav
      aria-label="On this page"
      className="sticky top-24 hidden w-44 shrink-0 self-start lg:block"
    >
      <p className="text-muted-foreground text-xs font-medium">On this page</p>
      <ul className="mt-3 flex flex-col gap-2">
        {sections.map((section) => {
          const active = section.id === activeId;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  linkClass,
                  active ? "text-primary" : "text-muted-foreground"
                )}
              >
                {section.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
