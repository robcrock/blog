"use client";

import { LucideMoon, LucideSun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/design-system/components/button";

const ThemeSwitcher = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      size="icon"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      variant="ghost"
      aria-label="Toggle theme"
    >
      <LucideMoon
        size={20}
        className="size-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90"
      />
      <LucideSun
        size={20}
        className="absolute size-5 scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0"
      />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
};

export { ThemeSwitcher };
