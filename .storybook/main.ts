import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path, { dirname } from "path";

import { defineMain } from "@storybook/react-vite/node";
import { mergeConfig, type Plugin } from "vite";

const globalsCssModule = path.resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../src/features/design-system/globals-css.ts"
);

// The contrast table reads globals.css through node:fs. The browser bundle
// cannot, so this plugin inlines the same file.
function inlineGlobalsCss(): Plugin {
  const cssPath = path.resolve(
    dirname(fileURLToPath(import.meta.url)),
    "../src/app/globals.css"
  );
  return {
    name: "inline-globals-css",
    enforce: "pre",
    transform(code, id) {
      const file = id.split("?")[0] ?? id;
      if (path.resolve(file) !== globalsCssModule) return null;
      if (!code.includes("readFileSync")) return null;
      return {
        code: `export const globalsCssSource = ${JSON.stringify(
          readFileSync(cssPath, "utf8")
        )};`,
        map: null,
      };
    },
  };
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineMain({
  stories: ["../src/**/*.stories.@(ts|tsx|mdx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-vitest"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  staticDirs: ["../public"],
  viteFinal: async (config) => {
    // Ensure proper path resolution for TypeScript paths
    return mergeConfig(config, {
      optimizeDeps: {
        include: ["@contentlayer2/core/client", "react-dom"],
      },
      plugins: [inlineGlobalsCss()],
      resolve: {
        alias: {
          "@": path.resolve(__dirname, "../src"),
        },
      },
    });
  },
});
