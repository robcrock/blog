import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import {
  isSpacingStep,
  scaleGroupExemptions,
  spacingExceptions,
  spacingSteps,
} from "./spacing";
import { fontWeightClasses, typeRoleClasses } from "./typography";

export type ScaleFinding = {
  file: string;
  line: number;
  className: string;
  message: string;
};

const allowedTypeRoles = typeRoleClasses.join(", ");
const allowedWeights = fontWeightClasses.join(", ");
const allowedSpacing = spacingSteps.join(", ");

const defaultFontSizes = new Set([
  "text-xs",
  "text-sm",
  "text-base",
  "text-lg",
  "text-xl",
  "text-2xl",
  "text-3xl",
  "text-4xl",
  "text-5xl",
  "text-6xl",
  "text-7xl",
  "text-8xl",
  "text-9xl",
]);

const extraFontWeights = new Set([
  "font-thin",
  "font-extralight",
  "font-light",
  "font-semibold",
  "font-extrabold",
  "font-black",
]);

const spacingPrefixes = [
  "scroll-mx",
  "scroll-my",
  "scroll-mt",
  "scroll-mr",
  "scroll-mb",
  "scroll-ml",
  "scroll-ms",
  "scroll-me",
  "scroll-m",
  "space-x",
  "space-y",
  "gap-x",
  "gap-y",
  "px",
  "py",
  "pt",
  "pr",
  "pb",
  "pl",
  "ps",
  "pe",
  "mx",
  "my",
  "mt",
  "mr",
  "mb",
  "ml",
  "ms",
  "me",
  "gap",
  "p",
  "m",
] as const;

const allowedRoleSet = new Set<string>(typeRoleClasses);
const allowedWeightSet = new Set<string>(fontWeightClasses);
const exceptionSet = new Set<string>(
  spacingExceptions.map((exception) => exception.className)
);

const skippedFiles = new Set([
  "src/design-system/scale-check.ts",
  "src/design-system/spacing.ts",
  "src/design-system/typography.ts",
]);

export function isScaleCheckExempt(relativePath: string): boolean {
  const normalized = relativePath.replaceAll("\\", "/");
  if (skippedFiles.has(normalized)) return true;
  if (normalized.startsWith("src/features/lab/generated/")) return true;
  if (/\.test\.(ts|tsx)$/.test(normalized)) return true;
  return scaleGroupExemptions.some((group) =>
    normalized.startsWith(group.path)
  );
}

function stripImportant(token: string): string {
  let value = token;
  if (value.startsWith("!")) value = value.slice(1);
  if (value.endsWith("!")) value = value.slice(0, -1);
  return value;
}

export function utilityOf(token: string): string {
  const value = stripImportant(token);
  let depth = 0;
  let lastColon = -1;
  for (let i = 0; i < value.length; i += 1) {
    const char = value[i];
    if (char === "[" || char === "(") depth += 1;
    else if (char === "]" || char === ")") depth -= 1;
    else if (char === ":" && depth === 0) lastColon = i;
  }
  return lastColon >= 0 ? value.slice(lastColon + 1) : value;
}

function looksLikeFontSize(value: string): boolean {
  const inner = value.trim();
  if (
    inner.startsWith("color:") ||
    inner.startsWith("#") ||
    inner.startsWith("rgb") ||
    inner.startsWith("hsl") ||
    inner.startsWith("oklch") ||
    inner.startsWith("lab(")
  ) {
    return false;
  }
  if (inner.startsWith("length:")) return true;
  return /^-?[\d.]+(px|rem|em|%|vw|vh|ch|ex|lh|rlh)?$/.test(inner);
}

function spacingValue(utility: string): string | null {
  const negative = utility.startsWith("-");
  const body = negative ? utility.slice(1) : utility;
  for (const prefix of spacingPrefixes) {
    if (body === prefix) return null;
    if (!body.startsWith(`${prefix}-`)) continue;
    return body.slice(prefix.length + 1);
  }
  return null;
}

function isSpacingValue(value: string): boolean {
  if (value === "auto" || value === "px" || value === "reverse") return true;
  if (value.startsWith("[") && value.endsWith("]")) return true;
  if (value.startsWith("(") && value.endsWith(")")) return true;
  return /^\d+(?:\.\d+)?$/.test(value);
}

function isAllowedSpacingValue(value: string): boolean {
  if (value === "auto" || value === "reverse") return true;
  if (value === "px") return false;
  if (value.startsWith("[") && value.endsWith("]")) return false;
  if (value.startsWith("(") && value.endsWith(")")) return false;
  return isSpacingStep(value);
}

export function findScaleIssue(className: string): string | null {
  if (exceptionSet.has(className) || exceptionSet.has(utilityOf(className))) {
    return null;
  }

  const utility = utilityOf(className);
  const bare = utility.startsWith("-") ? utility.slice(1) : utility;
  const [head, slash] = bare.split("/", 2);

  if (head && defaultFontSizes.has(head)) {
    return `${className} is not a type role. Use ${allowedTypeRoles}.`;
  }

  if (head && allowedRoleSet.has(head) && slash) {
    return `${className} overrides a type role. Line height comes from the role.`;
  }

  const arbitrarySize = /^text-\[(.+)\]$/.exec(head ?? "");
  if (
    arbitrarySize?.[1] &&
    looksLikeFontSize(arbitrarySize[1].split("/")[0] ?? "")
  ) {
    return `${className} is not a type role. Use ${allowedTypeRoles}.`;
  }

  if (/^text-\(length:/.test(head ?? "")) {
    return `${className} is not a type role. Use ${allowedTypeRoles}.`;
  }

  if (
    extraFontWeights.has(bare) ||
    /^font-\[.+\]$/.test(bare) ||
    /^font-\(--/.test(bare)
  ) {
    return `${className} is not an allowed weight. Use ${allowedWeights}.`;
  }

  if (allowedWeightSet.has(bare)) return null;

  if (/^leading-/.test(bare)) {
    return `${className} overrides a type role. Line height comes from the role.`;
  }

  if (/^tracking-/.test(bare)) {
    return `${className} overrides a type role. Tracking comes from the role.`;
  }

  const value = spacingValue(utility);
  if (value === null || !isSpacingValue(value)) return null;
  if (isAllowedSpacingValue(value)) return null;
  return `${className} is off the spacing scale. Use ${allowedSpacing}.`;
}

function stripComments(source: string): string {
  let output = "";
  let i = 0;
  let quote: string | null = null;
  while (i < source.length) {
    const char = source[i] ?? "";
    const next = source[i + 1] ?? "";
    if (quote) {
      output += char;
      if (char === "\\" && i + 1 < source.length) {
        output += source[i + 1];
        i += 2;
        continue;
      }
      if (char === quote) quote = null;
      i += 1;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      output += char;
      i += 1;
      continue;
    }
    if (char === "/" && next === "/") {
      while (i < source.length && source[i] !== "\n") {
        output += " ";
        i += 1;
      }
      continue;
    }
    if (char === "/" && next === "*") {
      output += "  ";
      i += 2;
      while (
        i < source.length &&
        !(source[i] === "*" && source[i + 1] === "/")
      ) {
        output += source[i] === "\n" ? "\n" : " ";
        i += 1;
      }
      if (i < source.length) {
        output += "  ";
        i += 2;
      }
      continue;
    }
    output += char;
    i += 1;
  }
  return output;
}

function classTokensFromSource(
  source: string
): { token: string; index: number }[] {
  const tokens: { token: string; index: number }[] = [];
  const stringOrApply = /(["'`])((?:\\.|(?!\1)[\s\S])*?)\1|@apply\s+([^;]+);/g;
  let match: RegExpExecArray | null;
  while ((match = stringOrApply.exec(source))) {
    const chunk = match[2] ?? match[3] ?? "";
    const chunkStart = match.index + (match[1] ? 1 : match[0].indexOf(chunk));
    const parts = chunk.split(/(\s+)/);
    let offset = 0;
    for (const part of parts) {
      if (part && !/^\s+$/.test(part)) {
        tokens.push({ token: part, index: chunkStart + offset });
      }
      offset += part.length;
    }
  }
  return tokens;
}

function lineOf(source: string, index: number): number {
  return source.slice(0, index).split("\n").length;
}

export function checkSource(source: string, file: string): ScaleFinding[] {
  if (isScaleCheckExempt(file)) return [];
  const findings: ScaleFinding[] = [];
  const seen = new Set<string>();
  const scanned = stripComments(source);
  for (const { token, index } of classTokensFromSource(scanned)) {
    const className = token.replace(/,$/, "");
    const message = findScaleIssue(className);
    if (!message) continue;
    const line = lineOf(scanned, index);
    const key = `${line}:${className}`;
    if (seen.has(key)) continue;
    seen.add(key);
    findings.push({ file, line, className, message });
  }
  return findings;
}

function walk(dir: string, files: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const next = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(next, files);
    else if (/\.(tsx|ts|css|jsx|js)$/.test(entry.name)) files.push(next);
  }
  return files;
}

export function checkSrc(root: string): ScaleFinding[] {
  const src = path.join(root, "src");
  const findings: ScaleFinding[] = [];
  for (const file of walk(src)) {
    const relative = path.relative(root, file).replaceAll("\\", "/");
    findings.push(...checkSource(readFileSync(file, "utf8"), relative));
  }
  return findings;
}

export function formatScaleFindings(findings: ScaleFinding[]): string {
  if (findings.length === 0) {
    return "scale-check: no typography or spacing findings.";
  }
  const lines = findings.map(
    (finding) => `${finding.file}:${finding.line}: ${finding.message}`
  );
  return [
    `scale-check: ${findings.length} report-only finding${findings.length === 1 ? "" : "s"}.`,
    ...lines,
  ].join("\n");
}
