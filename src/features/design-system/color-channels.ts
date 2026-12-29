/**
 * HSL channels for the contrast pairs. Values match `:root` and `.dark`
 * in src/design-system/tokens.css. contrast.test.ts fails if they drift.
 */
export const colorChannels = {
  light: {
    background: "0 0% 98%",
    foreground: "0 0% 10%",
    card: "0 0% 100%",
    primary: "7 57% 50%",
    "primary-foreground": "0 0% 100%",
    link: "7 57% 50%",
    muted: "0 0% 96%",
    "muted-foreground": "0 0% 43.5%",
    destructive: "0 72% 51%",
  },
  dark: {
    background: "0 0% 8%",
    foreground: "0 0% 95%",
    card: "0 0% 12%",
    primary: "6 80% 48.8%",
    "primary-foreground": "0 0% 100%",
    link: "6 80% 56.4%",
    muted: "0 0% 18%",
    "muted-foreground": "0 0% 60%",
    destructive: "0 75% 52.4%",
  },
} as const;

export type ColorChannelName = keyof (typeof colorChannels)["light"];
