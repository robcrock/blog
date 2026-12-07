import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import storybook from "eslint-plugin-storybook";
import { defineConfig, globalIgnores } from "eslint/config";
import outtrue from "outtrue";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...storybook.configs["flat/recommended"],
  prettier,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    ignores: [
      // Stories show primitives. They are not product call sites.
      "**/*.stories.tsx",
      // Generated lab sandbox manifest. Not authored UI.
      "src/features/lab/generated/**",
      // Unused Figma extraction. Nothing under src/ imports it.
      // scripts/sync-tokens.mjs only copies token values into this folder.
      "design-system/**",
    ],
    plugins: { "design-system": outtrue },
    settings: {
      "design-system": {
        primitives: "src/shared/components",
      },
    },
    rules: {
      ...outtrue.configs.base.rules,
      "design-system/no-raw-values": "error",
    },
  },
  {
    files: ["src/features/lab/exhibits/**"],
    plugins: { "design-system": outtrue },
    rules: {
      // Lab exhibits recreate another product's UI. Those hex values are
      // the recreated design. The like-button hsl(${...}) is computed.
      "design-system/no-raw-values": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next.
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Generated and vendor output.
    ".contentlayer/**",
    "node_modules/**",
    "storybook-static/**",
    "public/**",
    "coverage/**",
    "**/*.tsbuildinfo",
    ".vercel/**",
    ".lab-shots/**",
    "codesandboxes/_extracted/**",
    "design-system/.extraction/**",
    "design-system/figma-desktop-bridge/**",
    "design-system/figma-import-plugin/**",
    // ESLint skips dot-directories by default; Storybook's plugin lints these.
    "!.storybook/**",
    "!design-system/.storybook/**",
  ]),
]);

export default eslintConfig;
