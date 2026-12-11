import { cn } from "@/shared/lib/utils";

import {
  aaLargeMinimum,
  aaNormalMinimum,
  documentedContrast,
  formatRatio,
  meetsAaLarge,
  meetsAaNormal,
} from "./contrast";
import { globalsCssSource } from "./globals-css";
import { colorGroups } from "./tokens";
import { colorUsage, UsageNotes } from "./usage-notes";

function Grade({ passes }: { passes: boolean }) {
  return (
    <span className={cn(!passes && "font-medium")}>
      {passes ? "Pass" : "Fail"}
    </span>
  );
}

function Ratio({ ratio }: { ratio: number }) {
  return (
    <>
      <span className="block font-mono text-xs">{formatRatio(ratio)}</span>
      <span className="mt-1 block text-xs">
        Normal <Grade passes={meetsAaNormal(ratio)} />
      </span>
      <span className="block text-xs">
        Large <Grade passes={meetsAaLarge(ratio)} />
      </span>
    </>
  );
}

export function ColorPalette() {
  const rows = documentedContrast(globalsCssSource);

  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={colorUsage} />
      <div>
        <h3 className="text-muted-foreground font-mono text-xs">Contrast</h3>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-pretty">
          These are the foreground and background pairs the site paints
          together. The ratio is computed from the HSL channels in globals.css.
          Normal text passes AA at {aaNormalMinimum}. Large text passes at{" "}
          {aaLargeMinimum}.
        </p>
        <ul className="divide-border mt-4 divide-y">
          {rows.map((row) => (
            <li key={`${row.foreground}-${row.background}`} className="py-4">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "border-border inline-flex h-8 shrink-0 items-center rounded-md border px-2 text-sm",
                    row.sampleClass
                  )}
                >
                  Ag
                </span>
                <p className="font-mono text-xs">
                  {row.foreground} on {row.background}
                </p>
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-4">
                <div data-theme="light">
                  <dt className="text-muted-foreground font-mono text-xs">
                    Light
                  </dt>
                  <dd className="mt-1">
                    <Ratio ratio={row.light} />
                  </dd>
                </div>
                <div data-theme="dark">
                  <dt className="text-muted-foreground font-mono text-xs">
                    Dark
                  </dt>
                  <dd className="mt-1">
                    <Ratio ratio={row.dark} />
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
      {colorGroups.map((group) => (
        <div key={group.title}>
          <h3 className="text-muted-foreground font-mono text-xs">
            {group.title}
          </h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
            {group.tokens.map((token) => (
              <li key={token.name}>
                <div
                  aria-hidden="true"
                  className={cn(
                    "border-border h-14 rounded-md border",
                    token.className
                  )}
                />
                <p className="text-muted-foreground mt-2 font-mono text-xs">
                  {token.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
