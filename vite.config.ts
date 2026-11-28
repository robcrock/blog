import { defineConfig } from "vite-plus";

const ignorePatterns = [
  ".next/**",
  "out/**",
  "build/**",
  "next-env.d.ts",
  ".contentlayer/**",
  "node_modules/**",
  "storybook-static/**",
  "public/**",
  "coverage/**",
  "**/*.tsbuildinfo",
  ".vercel/**",
  ".lab-shots/**",
  "codesandboxes/**",
  "**/*.stories.ts",
  "**/*.stories.tsx",
  ".storybook/**",
  "design-system/.storybook/**",
  "design-system/src/stories/**",
  "design-system/.extraction/**",
  "design-system/figma-desktop-bridge/**",
  "design-system/figma-import-plugin/**",
  "pnpm-lock.yaml",
];

export default defineConfig({
  check: {
    fmt: false,
    lint: false,
  },
  lint: {
    ignorePatterns,
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
