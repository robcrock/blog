import { colorChannels, type ColorChannelName } from "./color-channels";

/**
 * Foreground on background pairs the site paints together.
 * `sampleClass` is the Tailwind pair, so the swatch uses those tokens.
 */
export const contrastPairs = [
  {
    foreground: "foreground",
    background: "background",
    sampleClass: "bg-background text-foreground",
  },
  {
    foreground: "link",
    background: "background",
    sampleClass: "bg-background text-link",
  },
  {
    foreground: "muted-foreground",
    background: "background",
    sampleClass: "bg-background text-muted-foreground",
  },
  {
    foreground: "muted-foreground",
    background: "card",
    sampleClass: "bg-card text-muted-foreground",
  },
  {
    foreground: "muted-foreground",
    background: "muted",
    sampleClass: "bg-muted text-muted-foreground",
  },
  {
    foreground: "primary-foreground",
    background: "primary",
    sampleClass: "bg-primary text-primary-foreground",
  },
  {
    foreground: "secondary-foreground",
    background: "secondary",
    sampleClass: "bg-secondary text-secondary-foreground",
  },
  {
    foreground: "accent-foreground",
    background: "accent",
    sampleClass: "bg-accent text-accent-foreground",
  },
  {
    foreground: "destructive-foreground",
    background: "destructive",
    sampleClass: "bg-destructive text-destructive-foreground",
  },
  {
    foreground: "card-foreground",
    background: "card",
    sampleClass: "bg-card text-card-foreground",
  },
  {
    foreground: "popover-foreground",
    background: "popover",
    sampleClass: "bg-popover text-popover-foreground",
  },
] as const;

export type ContrastPair = (typeof contrastPairs)[number];

/** WCAG 2.x AA for normal text. */
export const aaNormalMinimum = 4.5;
/** WCAG 2.x AA for large text. */
export const aaLargeMinimum = 3;

export type Hsl = { h: number; s: number; l: number };

export type ContrastRow = {
  foreground: ContrastPair["foreground"];
  background: ContrastPair["background"];
  sampleClass: ContrastPair["sampleClass"];
  light: number;
  dark: number;
};

export function parseHslChannels(value: string): Hsl {
  const match = /^(-?[\d.]+)\s+([\d.]+)%\s+([\d.]+)%$/.exec(value.trim());
  if (!match?.[1] || !match[2] || !match[3]) {
    throw new Error(`Not HSL channels: ${value}`);
  }
  return {
    h: Number(match[1]),
    s: Number(match[2]),
    l: Number(match[3]),
  };
}

/**
 * WCAG 2.x contrast ratio. Relative luminance uses the 0.04045 sRGB
 * threshold from WCAG 2.1 and 2.2.
 */
export function contrastRatio(foreground: Hsl, background: Hsl): number {
  const foregroundLuminance = relativeLuminance(foreground);
  const backgroundLuminance = relativeLuminance(background);
  const lighter = Math.max(foregroundLuminance, backgroundLuminance);
  const darker = Math.min(foregroundLuminance, backgroundLuminance);
  return (lighter + 0.05) / (darker + 0.05);
}

export function meetsAaNormal(ratio: number): boolean {
  return ratio >= aaNormalMinimum;
}

export function meetsAaLarge(ratio: number): boolean {
  return ratio >= aaLargeMinimum;
}

export function formatRatio(ratio: number): string {
  return `${ratio.toFixed(2)}:1`;
}

function readChannel(
  theme: Readonly<Record<ColorChannelName, string>>,
  name: string
): string {
  if (!(name in theme)) throw new Error(`Missing color channel ${name}`);
  return theme[name as ColorChannelName];
}

export function contrastRowsFromChannels(channels: {
  light: (typeof colorChannels)["light"];
  dark: (typeof colorChannels)["dark"];
}): ContrastRow[] {
  return contrastPairs.map((pair) => ({
    foreground: pair.foreground,
    background: pair.background,
    sampleClass: pair.sampleClass,
    light: contrastRatio(
      parseHslChannels(readChannel(channels.light, pair.foreground)),
      parseHslChannels(readChannel(channels.light, pair.background))
    ),
    dark: contrastRatio(
      parseHslChannels(readChannel(channels.dark, pair.foreground)),
      parseHslChannels(readChannel(channels.dark, pair.background))
    ),
  }));
}

export const contrastRows = contrastRowsFromChannels(colorChannels);

function relativeLuminance({ h, s, l }: Hsl): number {
  const [red, green, blue] = hslToSrgb(h, s / 100, l / 100);
  return (
    0.2126 * linearize(red) +
    0.7152 * linearize(green) +
    0.0722 * linearize(blue)
  );
}

function linearize(channel: number): number {
  return channel <= 0.04045
    ? channel / 12.92
    : ((channel + 0.055) / 1.055) ** 2.4;
}

function hslToSrgb(h: number, s: number, l: number): [number, number, number] {
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const hue = (((h % 360) + 360) % 360) / 60;
  const x = chroma * (1 - Math.abs((hue % 2) - 1));
  let red = 0;
  let green = 0;
  let blue = 0;
  if (hue < 1) [red, green, blue] = [chroma, x, 0];
  else if (hue < 2) [red, green, blue] = [x, chroma, 0];
  else if (hue < 3) [red, green, blue] = [0, chroma, x];
  else if (hue < 4) [red, green, blue] = [0, x, chroma];
  else if (hue < 5) [red, green, blue] = [x, 0, chroma];
  else [red, green, blue] = [chroma, 0, x];
  const match = l - chroma / 2;
  return [red + match, green + match, blue + match];
}
