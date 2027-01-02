"use client";

import { useEffect, useState, type MouseEvent } from "react";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/design-system/components/button";
import { Logo } from "@/design-system/components/logo";
import { ThemeToggle } from "@/design-system/components/theme-toggle";
import {
  renderSocialIcon,
  type SocialLink,
} from "@/design-system/social-icons";

export function SiteHeader({ links }: { links: readonly SocialLink[] }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    if (!isHome) return;
    const hero = document.getElementById("hero-section");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHome]);

  const headerVisible = !isHome || !heroInView;

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          opacity: headerVisible ? 1 : 0,
          y: headerVisible ? 0 : "-100%",
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          pointerEvents: headerVisible ? "auto" : "none",
        }}
        // @ts-expect-error - Framer Motion 11 + React 19 type compatibility issue
        className="bg-background/95 fixed top-0 right-0 left-0 z-100 backdrop-blur-xs"
      >
        <div className="relative container mx-auto flex max-w-6xl flex-col items-center px-4 py-2 md:flex-row">
          <div className="-ml-2 flex w-full items-center gap-1 md:w-auto md:gap-4">
            <div className="shrink-0">
              <Link
                href="/"
                onClick={handleLogoClick}
                className="focus-visible:ring-primary block rounded ring-offset-1 focus-visible:ring-2 focus-visible:outline-hidden"
              >
                <Logo className="h-13.5 w-13.5 md:h-17 md:w-17" />
              </Link>
            </div>

            <div className="flex min-w-0 shrink-0 flex-col items-start justify-center">
              <h1 className="text-heading self-start font-bold whitespace-nowrap">
                Robert Crocker
              </h1>

              <p className="text-ui text-muted-foreground">
                Craft obsessed developer who designs.
              </p>
            </div>
          </div>

          <div className="relative z-101 flex w-full items-center md:order-3 md:ml-auto md:w-auto">
            <div className="hidden items-center pr-9 md:flex">
              {links.map(({ href, icon }) => (
                <Button
                  key={href}
                  variant="ghost"
                  size="icon"
                  render={<Link href={href} />}
                >
                  {renderSocialIcon({ iconName: icon, size: 20 })}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </motion.header>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-101">
        <div className="container mx-auto flex h-17.5 max-w-6xl items-center justify-end px-4 py-2 md:h-21">
          <div className="pointer-events-auto">
            <ThemeToggle />
          </div>
        </div>
      </div>
      {!isHome && <div className="h-17.5 md:h-21" aria-hidden="true" />}
    </>
  );
}
