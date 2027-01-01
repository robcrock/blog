/**
 * Shared lint and validator scope. eslint.config.mjs and scripts/ds-validate.ts
 * both read these paths so exemptions stay in one place.
 *
 * Lab exhibits and craft playgrounds match scaleGroupExemptions in
 * src/design-system/spacing.ts.
 */

export const componentDir = "src/design-system/components";
export const componentDirGlob = "src/design-system/components/**";

export const labExhibitsPrefix = "src/features/lab/exhibits/";
export const labExhibitsGlob = "src/features/lab/exhibits/**";

export const craftPlaygroundsPrefix = "src/features/craft/playgrounds/";
export const craftPlaygroundsGlob = "src/features/craft/playgrounds/**";

export const fullyExemptGlobs = [labExhibitsGlob, craftPlaygroundsGlob];

export function normalizePath(relativePath) {
  return relativePath.replaceAll("\\", "/");
}

export function isComponentDir(relativePath) {
  const normalized = normalizePath(relativePath);
  return (
    normalized === componentDir || normalized.startsWith(`${componentDir}/`)
  );
}

export function isFullyExempt(relativePath) {
  const normalized = normalizePath(relativePath);
  return (
    normalized.startsWith(labExhibitsPrefix) ||
    normalized.startsWith(craftPlaygroundsPrefix)
  );
}

/** Component implementations own appearance: restyle and arbitrary values. */
export function isRestyleExempt(relativePath) {
  return isComponentDir(relativePath);
}
