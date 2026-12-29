import { register } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

register("./resolve-ts.mjs", import.meta.url);

const { checkSrc, formatScaleFindings } = await import(
  pathToFileURL(
    path.join(
      path.dirname(fileURLToPath(import.meta.url)),
      "../src/design-system/scale-check.ts"
    )
  ).href
);

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const findings = checkSrc(root);
const output = formatScaleFindings(findings);

if (findings.length === 0) {
  console.log(output);
} else {
  console.warn(output);
}

// Report-only: findings never fail the process.
process.exit(0);
