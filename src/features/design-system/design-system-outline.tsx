"use client";

import { useEffect, useState } from "react";

import { cn } from "@/shared/lib/utils";
import { usePathname } from "next/navigation";

import { designSystemPages } from "./catalog";

const ACTIVATION_LINE = 112;

const linkClass =
  "block rounded text-sm transition-colors duration-200 hover:text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary";

function sectionAboveLine(ids: readonly string[]) {
  const root = document.documentElement;
  const atBottom =
    window.scrollY > 0 &&
    window.innerHeight + window.scrollY >= root.scrollHeight - 2;
  if (atBottom) return ids[ids.length - 1] ?? null;

  let current = ids[0] ?? null;
  for (const id of ids) {
    const element = document.getElementById(id);
    if (!element) continue;
    if (element.getBoundingClientRect().top <= ACTIVATION_LINE + 8) {
      current = id;
    }
  }
  return current;
}

function useActiveSection(ids: readonly string[]) {
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null);
  const idKey = ids.join(" ");

  useEffect(() => {
    const sectionIds = idKey ? idKey.split(" ") : [];
    const elements = sectionIds.flatMap((id) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    if (elements.length === 0) return;

    const update = () => {
      const next = sectionAboveLine(sectionIds);
      if (!next) return;
      setActiveId((current) => (current === next ? current : next));
    };

    const observer = new IntersectionObserver(update, {
      rootMargin: "-112px 0px 0px 0px",
      threshold: [0, 1],
    });
    for (const element of elements) observer.observe(element);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [idKey]);

  return activeId;
}

function Outline({ pathname }: { pathname: string }) {
  const page = designSystemPages.find((item) => item.path === pathname);
  const sections = page?.sections ?? [];
  const ids = sections.map((section) => section.id);
  const activeId = useActiveSection(ids);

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

export function DesignSystemOutline() {
  const pathname = usePathname();
  return <Outline key={pathname} pathname={pathname} />;
}
