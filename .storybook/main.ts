import { fileURLToPath } from "node:url";
import path, { dirname } from "path";

import { defineMain } from "@storybook/react-vite/node";
import { mergeConfig } from "vite";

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
        include: ["react-dom"],
      },
      resolve: {
        alias: [
          {
            find: "@/features/design-system/content",
            replacement: path.resolve(
              __dirname,
              "../src/features/design-system/content.client.tsx"
            ),
          },
          {
            find: "@",
            replacement: path.resolve(__dirname, "../src"),
          },
        ],
      },
    });
  },
});
