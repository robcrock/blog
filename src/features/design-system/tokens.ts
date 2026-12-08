export const colorGroups = [
  {
    title: "Surface",
    tokens: [
      { name: "background", className: "bg-background" },
      { name: "card", className: "bg-card" },
      { name: "popover", className: "bg-popover" },
      { name: "secondary", className: "bg-secondary" },
      { name: "muted", className: "bg-muted" },
    ],
  },
  {
    title: "Text",
    tokens: [
      { name: "foreground", className: "bg-foreground" },
      { name: "card-foreground", className: "bg-card-foreground" },
      { name: "popover-foreground", className: "bg-popover-foreground" },
      { name: "primary-foreground", className: "bg-primary-foreground" },
      { name: "secondary-foreground", className: "bg-secondary-foreground" },
      { name: "muted-foreground", className: "bg-muted-foreground" },
      { name: "accent-foreground", className: "bg-accent-foreground" },
      {
        name: "destructive-foreground",
        className: "bg-destructive-foreground",
      },
    ],
  },
  {
    title: "Accent",
    tokens: [
      { name: "primary", className: "bg-primary" },
      { name: "accent", className: "bg-accent" },
      { name: "destructive", className: "bg-destructive" },
      { name: "ring", className: "bg-ring" },
    ],
  },
  {
    title: "Border",
    tokens: [
      { name: "border", className: "bg-border" },
      { name: "input", className: "bg-input" },
    ],
  },
] as const;

export const fontFamilies = [
  { name: "Geist Sans", className: "font-sans" },
  { name: "Geist Mono", className: "font-mono" },
] as const;

export const textSizes = [
  { name: "text-xs", size: "12px" },
  { name: "text-sm", size: "14px" },
  { name: "text-base", size: "16px" },
  { name: "text-lg", size: "18px" },
  { name: "text-xl", size: "20px" },
  { name: "text-2xl", size: "24px" },
  { name: "text-3xl", size: "30px" },
  { name: "text-4xl", size: "36px" },
  { name: "text-5xl", size: "48px" },
  { name: "text-6xl", size: "60px" },
  { name: "text-7xl", size: "72px" },
  { name: "text-display", size: "84px" },
  { name: "text-8xl", size: "96px" },
] as const;

export const trackingSteps = [
  { name: "tracking-tightest", value: "-0.025em" },
  { name: "tracking-tighter", value: "-0.02em" },
] as const;

export const fontWeights = [
  { name: "font-light", value: "300" },
  { name: "font-normal", value: "400" },
  { name: "font-medium", value: "500" },
  { name: "font-semibold", value: "600" },
  { name: "font-bold", value: "700" },
] as const;
