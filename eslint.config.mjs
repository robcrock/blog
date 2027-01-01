import { plugin as shadcn } from "@shadcn/lint";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import storybook from "eslint-plugin-storybook";
import { defineConfig, globalIgnores } from "eslint/config";
import outtrue from "outtrue";

import {
  componentDirGlob,
  craftPlaygroundsGlob,
  labExhibitsGlob,
} from "./scripts/ds-lint-scope.mjs";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...storybook.configs["flat/recommended"],
  prettier,
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: { shadcn },
    settings: {
      shadcn: {
        // No components.json. Call sites import from this directory.
        ui: "@/design-system/components",
        note: "See DESIGN.md and the component's .meta.ts for what to use instead.",
      },
    },
    rules: {
      "shadcn/no-restyle": ["error", { allow: ["layout"], contracts: [] }],
      "shadcn/no-raw-colors": "error",
      "shadcn/no-arbitrary-values": "error",
    },
  },
  {
    files: [componentDirGlob],
    plugins: { shadcn },
    rules: {
      // Components own their appearance and may use structural values.
      "shadcn/no-restyle": "off",
      "shadcn/no-arbitrary-values": "off",
    },
  },
  {
    files: [
      // Same groups as scaleGroupExemptions in src/design-system/spacing.ts.
      labExhibitsGlob,
      craftPlaygroundsGlob,
    ],
    plugins: { shadcn },
    rules: {
      // Exhibits recreate another product. Playgrounds are essay demos.
      "shadcn/no-restyle": "off",
      "shadcn/no-raw-colors": "off",
      "shadcn/no-arbitrary-values": "off",
    },
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    ignores: [
      // Stories show primitives. They are not product call sites.
      "**/*.stories.tsx",
      // Generated lab sandbox manifest. Not authored UI.
      "src/features/lab/generated/**",
    ],
    plugins: { "design-system": outtrue },
    settings: {
      "design-system": {
        primitives: "src/design-system/components",
      },
    },
    rules: {
      ...outtrue.configs.base.rules,
      // Covered by shadcn/no-restyle and meta allowedClasses/allowedStyles.
      "design-system/layout-only-classname": "off",
      // Covered by shadcn/no-raw-colors, shadcn/no-arbitrary-values, and
      // validator raw-color.
      "design-system/no-raw-values": "off",
      "design-system/one-way-imports": [
        "error",
        {
          layers: [
            "src/design-system",
            "src/shared",
            "src/features",
            "src/app",
          ],
        },
      ],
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
    "node_modules/**",
    "storybook-static/**",
    "public/**",
    "coverage/**",
    "**/*.tsbuildinfo",
    ".vercel/**",
    ".lab-shots/**",
    "codesandboxes/_extracted/**",
    // ESLint skips dot-directories by default; Storybook's plugin lints these.
    "!.storybook/**",
  ]),
]);

export default eslintConfig;
