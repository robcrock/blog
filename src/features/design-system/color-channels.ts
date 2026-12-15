/**
 * HSL channels for the contrast pairs. Values match `:root` and `.dark`
 * in src/design-system/tokens.css. contrast.test.ts fails if they drift.
 */
export const colorChannels = {
  light: {
    background: "0 0% 98%",
    foreground: "0 0% 10%",
    card: "0 0% 100%",
    "card-foreground": "0 0% 10%",
    popover: "0 0% 100%",
    "popover-foreground": "0 0% 10%",
    primary: "7 57% 50%",
    "primary-foreground": "0 0% 100%",
    link: "7 57% 50%",
    secondary: "0 0% 96%",
    "secondary-foreground": "0 0% 10%",
    muted: "0 0% 96%",
    "muted-foreground": "0 0% 43.5%",
    accent: "7 57% 50.9%",
    "accent-foreground": "0 0% 100%",
    destructive: "0 72% 51%",
    "destructive-foreground": "0 0% 100%",
  },
  dark: {
    background: "0 0% 8%",
    foreground: "0 0% 95%",
    card: "0 0% 12%",
    "card-foreground": "0 0% 95%",
    popover: "0 0% 12%",
    "popover-foreground": "0 0% 95%",
    primary: "6 80% 48.8%",
    "primary-foreground": "0 0% 100%",
    link: "6 80% 56.4%",
    secondary: "0 0% 18%",
    "secondary-foreground": "0 0% 95%",
    muted: "0 0% 18%",
    "muted-foreground": "0 0% 60%",
    accent: "6 80% 48.8%",
    "accent-foreground": "0 0% 100%",
    destructive: "0 75% 52.4%",
    "destructive-foreground": "0 0% 100%",
  },
} as const;

export type ColorChannelName = keyof (typeof colorChannels)["light"];
