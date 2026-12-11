import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * The color channels the contrast table reads. Storybook's Vite config
 * replaces this module with the same file contents for the browser bundle.
 */
export const globalsCssSource = readFileSync(
  path.join(process.cwd(), "src/app/globals.css"),
  "utf8"
);
