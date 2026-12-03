import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-vite";

import "../src/app/globals.css";

import { ThemeProvider } from "../src/shared/theme/theme-provider";

import "./fonts.css"; // Define font CSS variables for Storybook

export default definePreview({
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "centered",
    backgrounds: {
      options: {
        light: {
          name: "light",
          value: "#ffffff",
        },

        dark: {
          name: "dark",
          value: "#0f172a",
        },
      },
    },
  },

  decorators: [
    (Story) => (
      <ThemeProvider>
        <div className="font-sans">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],

  initialGlobals: {
    backgrounds: {
      value: "light",
    },
  },
  addons: [addonDocs()],
});
