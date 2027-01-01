"use client";

import { useRef, useState } from "react";

import { cn } from "@/design-system/cn";
import { Button } from "@/design-system/components/button";
import { Card } from "@/design-system/components/card";

import { kitchenCopy } from "./kitchen-content";
import {
  CellLabel,
  MeasuredLine,
  readMotion,
  useMeasured,
  useThemeEpoch,
} from "./kitchen-measure";

function MotionTile({
  name,
  children,
  targetRef,
  revision,
}: {
  name: string;
  children: React.ReactNode;
  targetRef: React.RefObject<Element | null>;
  revision: number;
}) {
  const epoch = useThemeEpoch();
  const reading = useMeasured(targetRef, readMotion, epoch, revision);

  return (
    <div className="border-border border-b p-4">
      <CellLabel>{name}</CellLabel>
      <div className="mt-4">{children}</div>
      {reading ? (
        <MeasuredLine>
          {reading.animationName !== "none"
            ? `${reading.animationName} · ${reading.animationDuration} · ${reading.animationTimingFunction}`
            : `${reading.duration} · ${reading.timingFunction}`}
        </MeasuredLine>
      ) : (
        <MeasuredLine> </MeasuredLine>
      )}
    </div>
  );
}

export function KitchenMotion() {
  const hoverRef = useRef<HTMLButtonElement>(null);
  const quartRef = useRef<HTMLDivElement>(null);
  const fadeRef = useRef<HTMLDivElement>(null);
  const [hoverPlay, setHoverPlay] = useState(0);
  const [quartPlay, setQuartPlay] = useState(0);
  const [fadePlay, setFadePlay] = useState(0);
  const [quartOn, setQuartOn] = useState(false);
  const [fadeOn, setFadeOn] = useState(true);

  function playHover() {
    setHoverPlay((value) => value + 1);
    hoverRef.current?.focus();
  }

  function playQuart() {
    setQuartOn(false);
    setQuartPlay((value) => value + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setQuartOn(true));
    });
  }

  function playFade() {
    setFadeOn(false);
    setFadePlay((value) => value + 1);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setFadeOn(true));
    });
  }

  return (
    <div className="border-border border">
      <MotionTile name="Button hover" targetRef={hoverRef} revision={hoverPlay}>
        <Button
          ref={hoverRef}
          type="button"
          variant="outline"
          onClick={playHover}
        >
          {kitchenCopy.seeAll}
        </Button>
      </MotionTile>

      <MotionTile
        name="Card hoverShadow"
        targetRef={quartRef}
        revision={quartPlay}
      >
        <Card interaction="hoverShadow" className="w-full">
          <div
            ref={quartRef}
            className={cn(
              "p-4 transition-transform duration-200 ease-(--ease-out-quart)",
              quartOn && "translate-x-4"
            )}
          >
            <p className="text-body font-bold">
              {kitchenCopy.crafts.transformExplorer.title}
            </p>
          </div>
        </Card>
        <Button
          type="button"
          variant="outline"
          className="mt-2"
          onClick={playQuart}
        >
          {kitchenCopy.seeAll}
        </Button>
      </MotionTile>

      <MotionTile name="fade-in-up" targetRef={fadeRef} revision={fadePlay}>
        <div
          key={fadePlay}
          ref={fadeRef}
          className={cn(
            "bg-card border-border border p-4",
            fadeOn && "animate-fade-in-up"
          )}
        >
          <p className="text-body">{kitchenCopy.hidingScrollbars.title}</p>
        </div>
        <Button
          type="button"
          variant="outline"
          className="mt-2"
          onClick={playFade}
        >
          {kitchenCopy.seeAll}
        </Button>
      </MotionTile>
    </div>
  );
}
