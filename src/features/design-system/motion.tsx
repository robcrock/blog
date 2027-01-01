"use client";

import { useState } from "react";

import { cn } from "@/design-system/cn";
import { Button } from "@/design-system/components/button";

import { easeOutQuart, fadeInUp } from "./tokens";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Motion() {
  const [easePlaying, setEasePlaying] = useState(true);
  const [fadeRun, setFadeRun] = useState(0);

  function replayEase() {
    if (prefersReducedMotion()) return;
    setEasePlaying(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setEasePlaying(true));
    });
  }

  function replayFade() {
    if (prefersReducedMotion()) return;
    setFadeRun((run) => run + 1);
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="text-muted-foreground font-mono text-label">Easing</h3>
        <div className="bg-muted mt-4 h-14 w-64 overflow-hidden rounded-md">
          <div
            aria-hidden="true"
            className={cn(
              "bg-foreground mt-4 ml-2 size-8",
              easePlaying &&
                "translate-x-52 motion-safe:transition-transform motion-safe:duration-(--duration-hover)",
              easePlaying && easeOutQuart.className
            )}
          />
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-2"
          aria-label={`Replay ${easeOutQuart.name}`}
          onClick={replayEase}
        >
          Replay
        </Button>
        <p className="text-muted-foreground mt-2 font-mono text-label">
          <span className="block">{easeOutQuart.name}</span>
          <span className="block">{easeOutQuart.value}</span>
        </p>
      </div>

      <div>
        <h3 className="text-muted-foreground font-mono text-label">Animation</h3>
        <div className="mt-4 h-14">
          <div
            key={fadeRun}
            aria-hidden="true"
            className={cn(
              "bg-foreground size-8",
              fadeRun > 0 && fadeInUp.className,
              fadeRun > 0 && "motion-reduce:animate-none"
            )}
          />
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-2"
          aria-label={`Replay ${fadeInUp.name}`}
          onClick={replayFade}
        >
          Replay
        </Button>
        <p className="text-muted-foreground mt-2 font-mono text-label">
          <span className="block">{fadeInUp.name}</span>
          <span className="block">{fadeInUp.value}</span>
        </p>
      </div>
    </div>
  );
}
