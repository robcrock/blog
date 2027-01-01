"use client";

import { useEffect, useState, type ReactNode, type RefObject } from "react";

export type ContrastReading = {
  ratio: number;
  foregroundHex: string;
  backgroundHex: string;
  fontSizePx: number;
  fontWeight: number;
  large: boolean;
  minimum: number;
  passes: boolean;
};

export type TypeReading = {
  fontFamily: string;
  fontSizePx: number;
  fontWeight: number;
  lineHeightPx: number;
  letterSpacing: string;
};

export type ShapeReading = {
  borderRadius: string;
  boxShadow: string;
};

export type MotionReading = {
  duration: string;
  timingFunction: string;
  animationName: string;
  animationDuration: string;
  animationTimingFunction: string;
};

type Rgba = { r: number; g: number; b: number; a: number };

function parseChannel(value: string): number {
  if (value.endsWith("%")) return (Number(value.slice(0, -1)) / 100) * 255;
  return Number(value);
}

function parseAlpha(value: string | undefined): number {
  if (value === undefined) return 1;
  if (value.endsWith("%")) return Number(value.slice(0, -1)) / 100;
  return Number(value);
}

export function parseCssColor(input: string): Rgba | null {
  const value = input.trim().toLowerCase();
  if (!value || value === "transparent") {
    return { r: 0, g: 0, b: 0, a: 0 };
  }

  const hex = /^#([0-9a-f]{3,8})$/.exec(value);
  if (hex?.[1]) {
    const raw = hex[1];
    if (raw.length === 3 || raw.length === 4) {
      const r = Number.parseInt(raw[0] + raw[0], 16);
      const g = Number.parseInt(raw[1] + raw[1], 16);
      const b = Number.parseInt(raw[2] + raw[2], 16);
      const a =
        raw.length === 4 ? Number.parseInt(raw[3] + raw[3], 16) / 255 : 1;
      return { r, g, b, a };
    }
    if (raw.length === 6 || raw.length === 8) {
      const r = Number.parseInt(raw.slice(0, 2), 16);
      const g = Number.parseInt(raw.slice(2, 4), 16);
      const b = Number.parseInt(raw.slice(4, 6), 16);
      const a =
        raw.length === 8 ? Number.parseInt(raw.slice(6, 8), 16) / 255 : 1;
      return { r, g, b, a };
    }
  }

  const rgb = value.match(
    /^rgba?\(\s*([^\s,]+)(?:\s*,\s*|\s+)([^\s,]+)(?:\s*,\s*|\s+)([^\s,/]+)(?:\s*[,/]\s*([^\s)]+))?\s*\)$/
  );
  if (rgb?.[1] && rgb[2] && rgb[3]) {
    return {
      r: parseChannel(rgb[1]),
      g: parseChannel(rgb[2]),
      b: parseChannel(rgb[3]),
      a: parseAlpha(rgb[4]),
    };
  }

  return canvasColor(input);
}

function canvasColor(input: string): Rgba | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = input;
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  return {
    r: pixel[0] ?? 0,
    g: pixel[1] ?? 0,
    b: pixel[2] ?? 0,
    a: (pixel[3] ?? 0) / 255,
  };
}

function composite(foreground: Rgba, background: Rgba): Rgba {
  const a = foreground.a + background.a * (1 - foreground.a);
  if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
  return {
    r:
      (foreground.r * foreground.a +
        background.r * background.a * (1 - foreground.a)) /
      a,
    g:
      (foreground.g * foreground.a +
        background.g * background.a * (1 - foreground.a)) /
      a,
    b:
      (foreground.b * foreground.a +
        background.b * background.a * (1 - foreground.a)) /
      a,
    a,
  };
}

function channelLuminance(channel: number): number {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance({ r, g, b }: Rgba): number {
  return (
    0.2126 * channelLuminance(r) +
    0.7152 * channelLuminance(g) +
    0.0722 * channelLuminance(b)
  );
}

export function contrastRatio(foreground: Rgba, background: Rgba): number {
  const painted = composite(foreground, background);
  const lighter = Math.max(
    relativeLuminance(painted),
    relativeLuminance(background)
  );
  const darker = Math.min(
    relativeLuminance(painted),
    relativeLuminance(background)
  );
  return (lighter + 0.05) / (darker + 0.05);
}

export function formatHex({ r, g, b }: Rgba): string {
  const hex = (channel: number) =>
    Math.round(channel).toString(16).padStart(2, "0");
  return `#${hex(r)}${hex(g)}${hex(b)}`;
}

export function formatRatio(ratio: number): string {
  return `${ratio.toFixed(2)}:1`;
}

export function formatPx(value: number): string {
  return `${Number(value.toFixed(2))}px`;
}

function resolveBackground(element: Element): Rgba {
  let current: Element | null = element;
  let stacked: Rgba = { r: 0, g: 0, b: 0, a: 0 };

  while (current) {
    const parsed = parseCssColor(getComputedStyle(current).backgroundColor);
    if (parsed && parsed.a > 0) {
      stacked = stacked.a === 0 ? parsed : composite(stacked, parsed);
      if (stacked.a >= 0.999) return stacked;
    }
    current = current.parentElement;
  }

  const fallback = parseCssColor(
    getComputedStyle(document.body).backgroundColor
  );
  return fallback && fallback.a > 0
    ? composite(stacked, fallback)
    : stacked.a > 0
      ? stacked
      : { r: 255, g: 255, b: 255, a: 1 };
}

export function readContrast(element: Element): ContrastReading | null {
  const style = getComputedStyle(element);
  const foreground = parseCssColor(style.color);
  if (!foreground) return null;
  const background = resolveBackground(element);
  const fontSizePx = Number.parseFloat(style.fontSize);
  const fontWeight = Number.parseFloat(style.fontWeight);
  const large = fontSizePx >= 24 || (fontSizePx >= 18.66 && fontWeight >= 700);
  const minimum = large ? 3 : 4.5;
  const ratio = contrastRatio(foreground, background);
  return {
    ratio,
    foregroundHex: formatHex(composite(foreground, background)),
    backgroundHex: formatHex(background),
    fontSizePx,
    fontWeight,
    large,
    minimum,
    passes: ratio >= minimum,
  };
}

export function readType(element: Element): TypeReading {
  const style = getComputedStyle(element);
  const fontSizePx = Number.parseFloat(style.fontSize);
  const lineHeightPx =
    style.lineHeight === "normal"
      ? fontSizePx
      : Number.parseFloat(style.lineHeight);
  return {
    fontFamily: style.fontFamily,
    fontSizePx,
    fontWeight: Number.parseFloat(style.fontWeight),
    lineHeightPx,
    letterSpacing: style.letterSpacing,
  };
}

export function readShape(element: Element): ShapeReading {
  const style = getComputedStyle(element);
  return {
    borderRadius: style.borderRadius,
    boxShadow: style.boxShadow,
  };
}

export function readMotion(element: Element): MotionReading {
  const style = getComputedStyle(element);
  return {
    duration: style.transitionDuration,
    timingFunction: style.transitionTimingFunction,
    animationName: style.animationName,
    animationDuration: style.animationDuration,
    animationTimingFunction: style.animationTimingFunction,
  };
}

export function useThemeEpoch() {
  const [epoch, setEpoch] = useState(0);

  useEffect(() => {
    const bump = () => setEpoch((value) => value + 1);
    const observer = new MutationObserver(bump);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    window.addEventListener("resize", bump);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", bump);
    };
  }, []);

  return epoch;
}

export function useMeasured<T>(
  ref: RefObject<Element | null>,
  read: (element: Element) => T,
  epoch: number,
  revision = 0
): T | null {
  const [value, setValue] = useState<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const frame = requestAnimationFrame(() => {
      setValue(read(element));
    });
    return () => cancelAnimationFrame(frame);
  }, [epoch, read, ref, revision]);

  return value;
}

export function geistStatus(): {
  sans: boolean;
  mono: boolean;
  families: string[];
} {
  const families = [...document.fonts]
    .filter((face) => face.status === "loaded")
    .map((face) => face.family);
  const unique = [...new Set(families)];
  const sansName =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--font-geist-sans")
      .trim() || "Geist";
  const monoName =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--font-geist-mono")
      .trim() || "Geist Mono";
  return {
    sans:
      document.fonts.check(`16px ${sansName}`) ||
      unique.some((family) => /geist/i.test(family) && !/mono/i.test(family)),
    mono:
      document.fonts.check(`16px ${monoName}`) ||
      unique.some((family) => /geist/i.test(family) && /mono/i.test(family)),
    families: unique,
  };
}

export function CellLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-label text-muted-foreground font-medium">{children}</p>
  );
}

export function MeasuredLine({ children }: { children: ReactNode }) {
  return (
    <p className="text-label text-muted-foreground mt-2 font-mono">
      {children}
    </p>
  );
}
