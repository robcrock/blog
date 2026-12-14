import { spawnSync } from "node:child_process";
import { realpathSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

// .npmrc hoists every package to the root, and `vp check` resolves that copy
// before its own. oxlint 1.98 cannot load this vite-plus. package.json pins
// oxlint to 1.94, the version vite-plus already depends on, which loads the plugin.
const require = createRequire(import.meta.url);
const vitePlusDir = realpathSync(
  dirname(require.resolve("vite-plus/package.json"))
);
const fromVitePlus = createRequire(join(vitePlusDir, "package.json"));
const oxlintDir = dirname(fromVitePlus.resolve("oxlint/package.json"));
const result = spawnSync(
  join(oxlintDir, "bin", "oxlint"),
  ["-c", ".oxlintrc.json", "src"],
  { stdio: "inherit" }
);

process.exit(result.status ?? 1);
