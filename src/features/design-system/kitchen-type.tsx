"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/design-system/cn";
import { typeRoleClass, typeRoleNames } from "@/design-system/typography";

import { kitchenCopy } from "./kitchen-content";
import {
  CellLabel,
  formatPx,
  geistStatus,
  MeasuredLine,
  readType,
  useMeasured,
  useThemeEpoch,
} from "./kitchen-measure";

const sentences = {
  display: (
    <>
      Robert
      <br />
      Crocker
    </>
  ),
  title: kitchenCopy.hidingScrollbars.title,
  heading: kitchenCopy.frontendMentor.title,
  subheading: kitchenCopy.hidingScrollbars.heading,
  lead: kitchenCopy.postsLead,
  body: kitchenCopy.bio,
  ui: kitchenCopy.hidingScrollbars.description,
  label: kitchenCopy.hidingScrollbars.topic,
} as const;

const weights = {
  display: "font-bold",
  title: "font-bold",
  heading: "font-bold",
  subheading: "font-bold",
  lead: "font-normal",
  body: "font-normal",
  ui: "font-medium",
  label: "font-medium",
} as const;

function TypeRow({ role }: { role: (typeof typeRoleNames)[number] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const epoch = useThemeEpoch();
  const reading = useMeasured(ref, readType, epoch);
  const wrap = role === "heading" || role === "lead";

  return (
    <div className="border-border border-b p-4">
      <CellLabel>{role}</CellLabel>
      <p
        ref={ref}
        className={cn(
          "text-foreground mt-2",
          typeRoleClass(role),
          weights[role],
          wrap && "max-w-xs"
        )}
      >
        {sentences[role]}
      </p>
      {reading ? (
        <MeasuredLine>
          {reading.fontFamily} · {formatPx(reading.fontSizePx)} ·{" "}
          {reading.fontWeight} · {formatPx(reading.lineHeightPx)}
          {reading.letterSpacing !== "normal"
            ? ` · ${reading.letterSpacing}`
            : ""}
        </MeasuredLine>
      ) : (
        <MeasuredLine> </MeasuredLine>
      )}
    </div>
  );
}

export function KitchenType() {
  const epoch = useThemeEpoch();
  const [fonts, setFonts] = useState<ReturnType<typeof geistStatus> | null>(
    null
  );

  useEffect(() => {
    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (!cancelled) setFonts(geistStatus());
    });
    return () => {
      cancelled = true;
    };
  }, [epoch]);

  return (
    <div className="flex flex-col gap-8">
      <div className="border-border border p-4">
        <CellLabel>Geist</CellLabel>
        {fonts ? (
          <MeasuredLine>
            Sans {fonts.sans ? "loaded" : "missing"} · Mono{" "}
            {fonts.mono ? "loaded" : "missing"}
            {fonts.families.length > 0 ? ` · ${fonts.families.join(", ")}` : ""}
          </MeasuredLine>
        ) : (
          <MeasuredLine> </MeasuredLine>
        )}
      </div>

      <div className="border-border border">
        {typeRoleNames.map((role) => (
          <TypeRow key={role} role={role} />
        ))}
      </div>
    </div>
  );
}
