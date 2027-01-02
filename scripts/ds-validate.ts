/**
 * Design-system validator. Tokens come from DESIGN.md. Component contracts
 * come from every *.meta.ts under src/design-system/components. Theme drift
 * reuses generateTokensCss and generateScaleTs from scripts/ds-theme.ts.
 *
 * Palette classes and raw colors in className are left to @shadcn/lint.
 * This script covers CSS, style objects, string literals, unknown color
 * tokens, replaced elements, limits, call-site contracts, the spacing
 * and type scale, undefined shadow utilities, and transition duration or
 * easing classes that do not match DESIGN.md motion. Allowed spacing steps,
 * type roles, weights, documented exceptions, shadow names, and motion
 * durations and easings are read from DESIGN.md.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import ts from "typescript";

import {
  componentDir,
  isComponentDir,
  isFullyExempt,
  isRestyleExempt,
  normalizePath,
} from "./ds-lint-scope.mjs";
import {
  generateScaleTs,
  generateTokensCss,
  isTypeRoleKey,
  parseDesignMd,
  readRoundedRule,
  readSpacingRule,
  readTypeScale,
} from "./ds-theme";

const here = path.dirname(fileURLToPath(import.meta.url));
const defaultRoot = path.join(here, "..");

export const RULE = {
  rawColor: "raw-color",
  unknownToken: "unknown-token",
  rawElement: "raw-element",
  limit: "limit",
  themeDrift: "theme-drift",
  allowedClass: "allowed-class",
  allowedStyle: "allowed-style",
  offScaleSpacing: "off-scale-spacing",
  offScaleType: "off-scale-type",
  unknownShadow: "unknown-shadow",
  offTokenMotion: "off-token-motion",
} as const;

export type RuleId = (typeof RULE)[keyof typeof RULE];
export type Finding = {
  file: string;
  line: number;
  rule: RuleId;
  text: string;
  message: string;
};
export type Baseline = {
  [file: string]: { [rule: string]: { [text: string]: number } };
};

type Yaml = string | Yaml[] | { [key: string]: Yaml };
type ComponentMeta = {
  component: string;
  whenNotToUse: { when: string; why: string; instead: string }[];
  limits?: {
    maxLabelChars?: number;
    maxPerView?: { prop: string; value: string; max: number };
  };
  replaces?: string[];
  example: string;
  allowedClasses?: string[];
  allowedStyles?: string[];
  file: string;
};
type Lab = { l: number; a: number; b: number };
type ColorRole = {
  role: string;
  theme: "light" | "dark" | "shared";
  value: string;
  lab: Lab | null;
};
type SpacingException = {
  className: string;
  where: string;
  reason: string;
};
type DesignTokens = {
  colors: ColorRole[];
  colorRoles: Set<string>;
  typeRoles: Set<string>;
  typeRoleNames: string[];
  fontWeights: string[];
  spacingSteps: string[];
  spacingExceptions: SpacingException[];
  shadowNames: Set<string>;
  motionDurations: Set<string>;
  motionDurationTokens: Set<string>;
  motionEasings: Set<string>;
  motionEaseTokens: Set<string>;
  deprecated: Set<string>;
  why: Map<string, string>;
};

const SCAN_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".css"]);
const SKIP_DIR = new Set([
  "node_modules",
  ".next",
  "out",
  "build",
  "coverage",
  "storybook-static",
  "public",
]);
const COLOR_PREFIXES = [
  "bg",
  "text",
  "border",
  "ring",
  "outline",
  "fill",
  "stroke",
  "from",
  "via",
  "to",
  "decoration",
  "accent",
  "caret",
  "divide",
  "placeholder",
];
const NON_COLOR_SUFFIX = new Set([
  "inherit",
  "current",
  "transparent",
  "black",
  "white",
  "none",
  "auto",
  "solid",
  "dashed",
  "dotted",
  "double",
  "hidden",
  "collapse",
  "separate",
  "inset",
]);
const TEXT_NON_COLOR = new Set([
  "xs",
  "sm",
  "base",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
  "5xl",
  "6xl",
  "7xl",
  "8xl",
  "9xl",
  "left",
  "center",
  "right",
  "justify",
  "start",
  "end",
  "wrap",
  "nowrap",
  "balance",
  "pretty",
  "clip",
  "ellipsis",
]);
const DELTA_E = 3;
const EXACT_DELTA_E = 0.6;
const RAW_COLOR_RE =
  /#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b|(?:rgba?|hsla?)\([^)]*\)/g;

export type ValidateOptions = {
  root?: string;
  ci?: boolean;
  writeBaseline?: boolean;
  baselinePath?: string;
};
export type ValidateResult = {
  findings: Finding[];
  errors: Finding[];
  baseline: Baseline;
  wroteBaseline: boolean;
  exitCode: number;
  output: string;
};

export async function validate(
  options: ValidateOptions = {}
): Promise<ValidateResult> {
  const root = options.root ?? defaultRoot;
  const ci = options.ci ?? false;
  const baselinePath =
    options.baselinePath ?? path.join(root, "ds-baseline.json");
  const findings = await collectFindings(root);
  const baselineExists = existsSync(baselinePath);
  const baseline = readBaseline(baselinePath);
  const bootstrapping = !ci && !baselineExists;
  const { errors, nextBaseline, stale } = applyBaseline(
    findings,
    bootstrapping ? countFindings(findings) : baseline,
    ci
  );
  const writeBaseline = options.writeBaseline ?? !ci;
  let wroteBaseline = false;
  if (writeBaseline && (bootstrapping || errors.length === 0)) {
    writeFileSync(baselinePath, `${JSON.stringify(nextBaseline, null, 2)}\n`);
    wroteBaseline = true;
  }

  const lines = findings.slice().sort(compareFindings).map(formatFinding);
  if (stale.length > 0) {
    lines.push(
      ...stale.map(
        (entry) =>
          `${entry.file}:1 stale-baseline ${entry.rule} holds ${entry.held} of "${entry.text}" but ${entry.present} ${entry.present === 1 ? "is" : "are"} present. Commit the smaller baseline with the fix.`
      )
    );
  }
  if (errors.length === 0 && stale.length === 0) {
    lines.push(
      ci
        ? "ds-validate: no new findings"
        : `ds-validate: baseline updated (${countBaseline(nextBaseline)} entries)`
    );
  }
  return {
    findings,
    errors,
    baseline: nextBaseline,
    wroteBaseline,
    exitCode: errors.length > 0 || stale.length > 0 ? 1 : 0,
    output: `${lines.join("\n")}\n`,
  };
}

export async function collectFindings(root: string): Promise<Finding[]> {
  const findings: Finding[] = [...checkTheme(root)];
  const designPath = path.join(root, "DESIGN.md");
  if (!existsSync(designPath)) {
    findings.push({
      file: "DESIGN.md",
      line: 1,
      rule: RULE.themeDrift,
      text: "DESIGN.md",
      message:
        "DESIGN.md is missing. Restore the design source of truth, then run pnpm ds:theme.",
    });
    return findings;
  }

  const tokens = readDesignTokens(readFileSync(designPath, "utf8"));
  const metas = await loadMetas(root);

  for (const file of listUiFiles(root)) {
    const relative = normalizePath(path.relative(root, file));
    if (isFullyExempt(relative)) continue;
    if (relative.endsWith(".meta.ts")) continue;
    if (/\.test\.(ts|tsx|js|jsx)$/.test(relative)) continue;
    if (relative === "src/design-system/tokens.css") continue;
    if (relative === "src/design-system/scale.ts") continue;
    if (relative === "src/features/craft/playground-tokens.css") continue;

    const source = readFileSync(file, "utf8");
    findings.push(
      ...(relative.endsWith(".css")
        ? scanCss(relative, source, tokens)
        : scanSource(relative, source, tokens, metas))
    );
  }
  return dedupeFindings(findings);
}

function checkTheme(root: string): Finding[] {
  const designPath = path.join(root, "DESIGN.md");
  const tokensPath = path.join(root, "src/design-system/tokens.css");
  const scalePath = path.join(root, "src/design-system/scale.ts");
  if (!existsSync(designPath) || !existsSync(tokensPath)) {
    return [themeDriftFinding()];
  }
  const source = readFileSync(designPath, "utf8");
  const findings: Finding[] = [];
  if (readFileSync(tokensPath, "utf8") !== generateTokensCss(source)) {
    findings.push(themeDriftFinding());
  }
  if (
    !existsSync(scalePath) ||
    readFileSync(scalePath, "utf8") !== generateScaleTs(source)
  ) {
    findings.push(scaleDriftFinding());
  }
  return findings;
}

function themeDriftFinding(): Finding {
  return {
    file: "src/design-system/tokens.css",
    line: 1,
    rule: RULE.themeDrift,
    text: "tokens.css",
    message:
      "Generated theme differs from DESIGN.md. tokens.css is generated from DESIGN.md. Run pnpm ds:theme.",
  };
}

function scaleDriftFinding(): Finding {
  return {
    file: "src/design-system/scale.ts",
    line: 1,
    rule: RULE.themeDrift,
    text: "scale.ts",
    message:
      "Generated scale data differs from DESIGN.md. scale.ts is generated from DESIGN.md. Run pnpm ds:theme.",
  };
}

export function readDesignTokens(source: string): DesignTokens {
  const doc = parseDesignMd(source);
  if (typeof doc === "string" || Array.isArray(doc)) {
    throw new Error("DESIGN.md front matter must be a map");
  }
  const colors: ColorRole[] = [];
  const colorRoles = new Set<string>();
  const deprecated = new Set<string>();
  const why = new Map<string, string>();
  if (doc.colors && typeof doc.colors !== "string" && !Array.isArray(doc.colors)) {
    collectColors(doc.colors, colors, colorRoles, deprecated, "shared");
  }
  const typeRoles = new Set<string>();
  const typeRoleNames: string[] = [];
  const fontWeights: string[] = [];
  if (
    doc.typography &&
    typeof doc.typography !== "string" &&
    !Array.isArray(doc.typography)
  ) {
    for (const [key, value] of Object.entries(doc.typography)) {
      if (key === "scale") continue;
      typeRoles.add(key);
      if (key.startsWith("weight-")) {
        const weight = key.slice(7);
        typeRoles.add(weight);
        fontWeights.push(weight);
      } else if (isTypeRoleKey(key)) {
        typeRoleNames.push(key);
      }
      if (isDeprecated(value)) deprecated.add(key);
    }
  }
  readTypeScale(doc);
  const spacingSteps = readSpacingRule(doc).steps.map(String);
  readRoundedRule(doc);
  const spacingExceptions = readSpacingExceptions(doc["spacing-exceptions"]);
  const motionTokens = readMotionTokens(doc.motion);
  collectWhy(source, why);
  return {
    colors,
    colorRoles,
    typeRoles,
    typeRoleNames,
    fontWeights,
    spacingSteps,
    spacingExceptions,
    shadowNames: readShadowNames(doc.shadow),
    ...motionTokens,
    deprecated,
    why,
  };
}

function readShadowNames(node: Yaml | undefined): Set<string> {
  if (!node || typeof node === "string" || Array.isArray(node)) return new Set();
  return new Set(Object.keys(node));
}

function readMotionTokens(node: Yaml | undefined): {
  motionDurations: Set<string>;
  motionDurationTokens: Set<string>;
  motionEasings: Set<string>;
  motionEaseTokens: Set<string>;
} {
  const motionDurations = new Set<string>();
  const motionDurationTokens = new Set<string>();
  const motionEasings = new Set<string>();
  const motionEaseTokens = new Set<string>(["--ease-out-quart"]);
  if (!node || typeof node === "string" || Array.isArray(node)) {
    return {
      motionDurations,
      motionDurationTokens,
      motionEasings,
      motionEaseTokens,
    };
  }
  for (const [name, value] of Object.entries(node)) {
    if (!value || typeof value === "string" || Array.isArray(value)) continue;
    if (typeof value.duration === "string") {
      motionDurations.add(normalizeDuration(value.duration));
    }
    if (typeof value.timingFunction === "string") {
      motionEasings.add(normalizeEasing(value.timingFunction));
    }
    if (name === "hover") {
      motionDurationTokens.add("--duration-hover");
      motionEaseTokens.add("--ease-hover");
    }
    if (name === "ease-out-quart") motionEaseTokens.add("--ease-out-quart");
  }
  return {
    motionDurations,
    motionDurationTokens,
    motionEasings,
    motionEaseTokens,
  };
}

function normalizeDuration(value: string): string {
  const trimmed = value.trim().toLowerCase();
  const ms = /^(\d+(?:\.\d+)?)ms$/.exec(trimmed);
  if (ms?.[1]) return `${Number(ms[1])}ms`;
  const seconds = /^(\d+(?:\.\d+)?)s$/.exec(trimmed);
  if (seconds?.[1]) return `${Number(seconds[1]) * 1000}ms`;
  return trimmed;
}

function normalizeEasing(value: string): string {
  return value.replace(/\s+/g, "").toLowerCase();
}

function readSpacingExceptions(node: Yaml | undefined): SpacingException[] {
  if (!node || typeof node === "string" || Array.isArray(node)) return [];
  return Object.values(node).flatMap((entry) => {
    if (!entry || typeof entry === "string" || Array.isArray(entry)) return [];
    const className = entry.className;
    const where = entry.where;
    const reason = entry.reason;
    if (
      typeof className !== "string" ||
      typeof where !== "string" ||
      typeof reason !== "string"
    ) {
      return [];
    }
    return [{ className, where, reason }];
  });
}

function collectColors(
  node: { [key: string]: Yaml },
  colors: ColorRole[],
  colorRoles: Set<string>,
  deprecated: Set<string>,
  theme: ColorRole["theme"]
): void {
  for (const [key, value] of Object.entries(node)) {
    if (
      (key === "light" || key === "dark") &&
      typeof value !== "string" &&
      !Array.isArray(value)
    ) {
      collectColors(value, colors, colorRoles, deprecated, key);
      continue;
    }
    const raw =
      typeof value === "string"
        ? value
        : !Array.isArray(value) && typeof value.value === "string"
          ? value.value
          : null;
    if (!raw) continue;
    colorRoles.add(key);
    if (isDeprecated(value) || isDeprecated(raw)) deprecated.add(key);
    colors.push({ role: key, theme, value: raw, lab: parseToLab(raw) });
  }
}

function isDeprecated(value: Yaml): boolean {
  if (typeof value === "string") return /\bdeprecated\b/i.test(value);
  if (Array.isArray(value)) return false;
  if (value.deprecated === "true" || value.deprecated === "yes") return true;
  return Object.values(value).some(
    (entry) => typeof entry === "string" && /\bdeprecated\b/i.test(entry)
  );
}

function collectWhy(source: string, why: Map<string, string>): void {
  const lines = source.split("\n");
  for (let i = 0; i < lines.length; i += 1) {
    const heading = /^- \*\*([^*]+)\*\*:\s*(.+)$/.exec(lines[i] ?? "");
    if (!heading?.[1] || !heading[2]) continue;
    const bits = [heading[2].trim()];
    for (let j = i + 1; j < lines.length; j += 1) {
      const next = lines[j] ?? "";
      if (/^- \*\*/.test(next) || /^## /.test(next)) break;
      const use = /^\s+- (Use|Avoid):\s*(.+)$/.exec(next);
      if (use?.[2]) bits.push(`${use[1]}: ${use[2].trim()}`);
    }
    why.set(heading[1], bits.join(" "));
  }
}

async function loadMetas(root: string): Promise<ComponentMeta[]> {
  const dir = path.join(root, componentDir);
  if (!existsSync(dir)) return [];
  const metas: ComponentMeta[] = [];
  for (const file of globMeta(dir)) {
    const mod = (await import(pathToFileURL(file).href)) as Record<
      string,
      unknown
    >;
    metas.push({
      ...metaFromModule(mod),
      file: normalizePath(path.relative(root, file)),
    });
  }
  return metas;
}

function globMeta(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return globMeta(full);
      return entry.name.endsWith(".meta.ts") ? [full] : [];
    })
    .sort();
}

function metaFromModule(mod: Record<string, unknown>): ComponentMeta {
  const found = Object.values(mod).find(
    (value) =>
      value &&
      typeof value === "object" &&
      "component" in value &&
      "example" in value &&
      "whenNotToUse" in value
  );
  if (!found) throw new Error("meta module is missing a ComponentMeta export");
  return found as ComponentMeta;
}

function listUiFiles(root: string): string[] {
  const src = path.join(root, "src");
  return existsSync(src) ? walk(src) : [];
}

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (SKIP_DIR.has(entry.name)) return [];
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return SCAN_EXT.has(path.extname(entry.name)) ? [full] : [];
  });
}

function scanCss(
  file: string,
  source: string,
  tokens: DesignTokens
): Finding[] {
  const findings: Finding[] = [];
  source.split("\n").forEach((line, index) => {
    for (const raw of rawColorsIn(line)) {
      findings.push(rawColorFinding(file, index + 1, raw, tokens));
    }
    for (const quoted of line.matchAll(/(["'`])((?:\\.|(?!\1)[\s\S])*?)\1/g)) {
      findings.push(
        ...scaleFindingsIn(file, index + 1, quoted[2] ?? "", tokens)
      );
      findings.push(
        ...shadowAndMotionFindingsIn(file, index + 1, quoted[2] ?? "", tokens)
      );
    }
    const apply = /@apply\s+([^;]+)/.exec(line);
    if (!apply?.[1]) return;
    findings.push(...scaleFindingsIn(file, index + 1, apply[1], tokens));
    findings.push(
      ...shadowAndMotionFindingsIn(file, index + 1, apply[1], tokens)
    );
    for (const className of classTokens(apply[1])) {
      const unknown = unknownToken(stripVariants(className), tokens);
      if (unknown) {
        findings.push({
          file,
          line: index + 1,
          rule: RULE.unknownToken,
          text: className,
          message: unknown,
        });
      }
    }
  });
  return findings;
}

function scanSource(
  file: string,
  source: string,
  tokens: DesignTokens,
  metas: ComponentMeta[]
): Finding[] {
  const kind = file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    kind
  );
  const findings: Finding[] = [];
  const metaByName = new Map(metas.map((meta) => [meta.component, meta]));
  const replaced = replacedElements(metas);
  const perView = new Map<string, { line: number; text: string }[]>();

  const visit = (node: ts.Node): void => {
    if (
      ts.isStringLiteralLike(node) ||
      ts.isNoSubstitutionTemplateLiteral(node)
    ) {
      const line = lineOf(sf, node);
      // shadcn/no-raw-colors already covers className and color attributes.
      if (!isClassContext(node) && !isColorAttribute(node)) {
        for (const raw of rawColorsIn(node.text)) {
          findings.push(rawColorFinding(file, line, raw, tokens));
        }
      }
      if (isClassContext(node)) {
        for (const className of classTokens(node.text)) {
          const unknown = unknownToken(stripVariants(className), tokens);
          if (unknown) {
            findings.push({
              file,
              line,
              rule: RULE.unknownToken,
              text: className,
              message: unknown,
            });
          }
        }
        findings.push(
          ...dividerClassFindings(file, line, node.text, metas)
        );
      }
      findings.push(...scaleFindingsIn(file, line, node.text, tokens));
      findings.push(...shadowAndMotionFindingsIn(file, line, node.text, tokens));
    }

    if (ts.isTemplateExpression(node)) {
      const line = lineOf(sf, node);
      findings.push(...scaleFindingsIn(file, line, node.head.text, tokens));
      findings.push(
        ...shadowAndMotionFindingsIn(file, line, node.head.text, tokens)
      );
      for (const span of node.templateSpans) {
        findings.push(
          ...scaleFindingsIn(
            file,
            lineOf(sf, span.literal),
            span.literal.text,
            tokens
          )
        );
        findings.push(
          ...shadowAndMotionFindingsIn(
            file,
            lineOf(sf, span.literal),
            span.literal.text,
            tokens
          )
        );
      }
    }

    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(sf);
      const line = lineOf(sf, node);
      findings.push(
        ...jsxFindings(file, line, tag, node, sf, metas, metaByName, replaced)
      );
      const meta = metaByName.get(tag);
      const maxPerView = meta?.limits?.maxPerView;
      if (
        meta &&
        maxPerView &&
        jsxProp(node, maxPerView.prop, sf) === maxPerView.value
      ) {
        const key = `${meta.component}:${maxPerView.prop}=${maxPerView.value}`;
        const list = perView.get(key) ?? [];
        list.push({
          line,
          text: `<${tag} ${maxPerView.prop}="${maxPerView.value}">`,
        });
        perView.set(key, list);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);

  for (const meta of metas) {
    const maxPerView = meta.limits?.maxPerView;
    if (!maxPerView) continue;
    const hits =
      perView.get(`${meta.component}:${maxPerView.prop}=${maxPerView.value}`) ??
      [];
    if (hits.length > maxPerView.max) {
      const extra = hits[maxPerView.max] ?? hits[0]!;
      findings.push({
        file,
        line: extra.line,
        rule: RULE.limit,
        text: extra.text,
        message: `${meta.component} with ${maxPerView.prop}="${maxPerView.value}" appears ${hits.length} times in this file; the limit is ${maxPerView.max}. Keep at most ${maxPerView.max} per file.`,
      });
    }
  }
  return findings;
}

function jsxFindings(
  file: string,
  line: number,
  tag: string,
  node: ts.JsxOpeningElement | ts.JsxSelfClosingElement,
  sf: ts.SourceFile,
  metas: ComponentMeta[],
  metaByName: Map<string, ComponentMeta>,
  replaced: Map<string, ComponentMeta[]>
): Finding[] {
  const findings: Finding[] = [];
  const rawTag = tag.toLowerCase();
  if (
    tag === rawTag &&
    replaced.has(rawTag) &&
    !exemptOwnElement(file, rawTag, metas)
  ) {
    findings.push({
      file,
      line,
      rule: RULE.rawElement,
      text: `<${rawTag}>`,
      message: rawElementMessage(rawTag, replaced.get(rawTag) ?? []),
    });
  }

  const meta = metaByName.get(tag);
  if (!meta) return findings;

  if (!isRestyleExempt(file) && meta.allowedClasses) {
    const allowed = new Set(meta.allowedClasses);
    for (const className of jsxClassNames(node, sf)) {
      if (!allowed.has(className) && !allowed.has(stripVariants(className))) {
        findings.push({
          file,
          line,
          rule: RULE.allowedClass,
          text: className,
          message: `"${className}" is not in ${meta.component} allowedClasses (${meta.allowedClasses.join(", ") || "none"}). Remove "${className}" or add a variant in the component.`,
        });
      }
    }
  }

  if (!isRestyleExempt(file) && meta.allowedStyles) {
    const allowed = new Set(meta.allowedStyles);
    for (const key of jsxStyleKeys(node, sf)) {
      if (!allowed.has(key)) {
        findings.push({
          file,
          line,
          rule: RULE.allowedStyle,
          text: key,
          message: `style key "${key}" is not in ${meta.component} allowedStyles (${meta.allowedStyles.join(", ") || "none"}). Remove the ${key} style or add it to allowedStyles in ${meta.file}.`,
        });
      }
    }
  }

  const maxLabelChars = meta.limits?.maxLabelChars;
  if (maxLabelChars !== undefined && ts.isJsxOpeningElement(node)) {
    const parent = node.parent;
    if (ts.isJsxElement(parent)) {
      for (const child of parent.children) {
        const label = literalChild(child);
        if (label !== null && label.length > maxLabelChars) {
          findings.push({
            file,
            line: lineOf(sf, child),
            rule: RULE.limit,
            text: label,
            message: `${meta.component} label "${label}" is ${label.length} characters; maxLabelChars is ${maxLabelChars}. shorten the label to ${maxLabelChars} characters.`,
          });
        }
      }
    }
  }
  return findings;
}

function exemptOwnElement(
  file: string,
  element: string,
  metas: ComponentMeta[]
): boolean {
  if (!isComponentDir(file)) return false;
  const base = path
    .basename(file)
    .replace(/\.(stories\.)?(tsx|ts|jsx|js)$/, "");
  return metas.some((meta) => {
    if (!meta.replaces?.includes(element)) return false;
    return base === path.basename(meta.file).replace(/\.meta\.ts$/, "");
  });
}

function replacedElements(
  metas: ComponentMeta[]
): Map<string, ComponentMeta[]> {
  const map = new Map<string, ComponentMeta[]>();
  for (const meta of metas) {
    for (const element of meta.replaces ?? []) {
      const list = map.get(element) ?? [];
      list.push(meta);
      map.set(element, list);
    }
  }
  return map;
}

function classNameTokens(text: string): string[] {
  return text
    .split(/\s+/)
    .map((token) => stripVariants(token.trim()))
    .filter(Boolean);
}

function isDividerBorderClassList(text: string): boolean {
  const tokens = classNameTokens(text);
  if (!tokens.includes("border-t")) return false;
  // A full box uses `border`. The lab lattice uses `border-l` with `border-t`.
  if (tokens.includes("border") || tokens.includes("border-l")) return false;
  return true;
}

function dividerClassFindings(
  file: string,
  line: number,
  text: string,
  metas: ComponentMeta[]
): Finding[] {
  if (!isDividerBorderClassList(text)) return [];
  const owners = metas.filter((meta) => meta.replaces?.includes("border-t"));
  if (owners.length === 0) return [];
  if (
    isComponentDir(file) &&
    owners.some(
      (meta) =>
        path.basename(file).replace(/\.(stories\.)?(tsx|ts|jsx|js)$/, "") ===
        path.basename(meta.file).replace(/\.meta\.ts$/, "")
    )
  ) {
    return [];
  }
  const names = owners.map((meta) => meta.component).join(" or ");
  return [
    {
      file,
      line,
      rule: RULE.rawElement,
      text: "border-t",
      message: `Raw border-t divider is replaced by ${names}. Use ${owners[0]?.component}: ${owners[0]?.example}`,
    },
  ];
}

function rawElementMessage(element: string, owners: ComponentMeta[]): string {
  const names = owners.map((meta) => meta.component).join(" or ");
  const guidance = owners
    .map((meta) => {
      const note = meta.whenNotToUse.find((entry) =>
        entry.when.toLowerCase().includes(element)
      );
      return note
        ? `${note.why} Use ${note.instead}.`
        : `Use ${meta.component}: ${meta.example}`;
    })
    .join(" ");
  return `Raw <${element}> is replaced by ${names}. ${guidance}`;
}

const DEFAULT_FONT_SIZES = new Set([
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
const FONT_WEIGHT_KEYWORDS = new Set([
  "thin",
  "extralight",
  "light",
  "normal",
  "medium",
  "semibold",
  "bold",
  "extrabold",
  "black",
]);
const SPACING_PREFIXES = [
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

function scaleFindingsIn(
  file: string,
  line: number,
  text: string,
  tokens: DesignTokens
): Finding[] {
  const findings: Finding[] = [];
  for (const className of scaleClassTokens(text)) {
    const issue = findScaleIssue(className, tokens);
    if (issue) findings.push(scaleFinding(file, line, className, issue));
  }
  return findings;
}

function shadowAndMotionFindingsIn(
  file: string,
  line: number,
  text: string,
  tokens: DesignTokens
): Finding[] {
  const findings: Finding[] = [];
  for (const className of scaleClassTokens(text)) {
    const issue = findShadowOrMotionIssue(className, tokens);
    if (issue) findings.push(scaleFinding(file, line, className, issue));
  }
  return findings;
}

function allowedShadows(tokens: DesignTokens): string {
  return [...tokens.shadowNames].map((name) => `shadow-${name}`).join(", ");
}

function allowedDurations(tokens: DesignTokens): string {
  const values = [...tokens.motionDurations];
  const generated = [...tokens.motionDurationTokens].map(
    (token) => `duration-(${token})`
  );
  return [
    ...generated,
    ...values.map((value) => `duration-${value.replace(/ms$/, "")}`),
  ].join(", ");
}

function allowedEasings(tokens: DesignTokens): string {
  return [...tokens.motionEaseTokens]
    .map((token) => `ease-(${token})`)
    .join(", ");
}

function findShadowOrMotionIssue(
  className: string,
  tokens: DesignTokens
): { rule: RuleId; message: string } | null {
  const utility = stripVariants(className);
  const shadow = /^shadow-(.+)$/.exec(utility);
  if (shadow?.[1]) {
    const name = shadow[1];
    if (name === "none" || tokens.shadowNames.has(name)) return null;
    return {
      rule: RULE.unknownShadow,
      message: `"${className}" is not a DESIGN.md shadow. Use ${allowedShadows(tokens) || "a shadow from DESIGN.md"}, or shadow-none.`,
    };
  }

  const duration = /^duration-(.+)$/.exec(utility);
  if (duration?.[1]) {
    if (isAllowedDuration(duration[1], tokens)) return null;
    return {
      rule: RULE.offTokenMotion,
      message: `"${className}" does not match DESIGN.md motion duration. Use ${allowedDurations(tokens)}.`,
    };
  }

  const easing = /^ease-(.+)$/.exec(utility);
  if (easing?.[1]) {
    if (isAllowedEasing(easing[1], tokens)) return null;
    return {
      rule: RULE.offTokenMotion,
      message: `"${className}" does not match DESIGN.md motion easing. Use ${allowedEasings(tokens)}.`,
    };
  }

  return null;
}

function isAllowedDuration(value: string, tokens: DesignTokens): boolean {
  const token = cssVarName(value);
  if (token) return tokens.motionDurationTokens.has(token);
  if (value.startsWith("[") && value.endsWith("]")) {
    return tokens.motionDurations.has(normalizeDuration(value.slice(1, -1)));
  }
  if (/^\d+(?:\.\d+)?$/.test(value)) {
    return tokens.motionDurations.has(`${Number(value)}ms`);
  }
  return false;
}

function isAllowedEasing(value: string, tokens: DesignTokens): boolean {
  const token = cssVarName(value);
  if (token) return tokens.motionEaseTokens.has(token);
  if (value.startsWith("[") && value.endsWith("]")) {
    return tokens.motionEasings.has(normalizeEasing(value.slice(1, -1)));
  }
  if (value === "linear") return tokens.motionEasings.has("linear");
  return false;
}

function cssVarName(value: string): string | null {
  const wrapped = /^\((--[a-z0-9-]+)\)$/.exec(value);
  return wrapped?.[1] ?? null;
}

function scaleFinding(
  file: string,
  line: number,
  className: string,
  issue: { rule: RuleId; message: string }
): Finding {
  return {
    file,
    line,
    rule: issue.rule,
    text: className,
    message: issue.message,
  };
}

function scaleClassTokens(text: string): string[] {
  return text
    .split(/\s+/)
    .map((token) => token.replace(/,$/, "").trim())
    .filter(Boolean);
}

function allowedTypeRoles(tokens: DesignTokens): string {
  return tokens.typeRoleNames.map((role) => `text-${role}`).join(", ");
}

function allowedWeights(tokens: DesignTokens): string {
  return tokens.fontWeights.map((weight) => `font-${weight}`).join(", ");
}

function allowedSpacing(tokens: DesignTokens): string {
  return tokens.spacingSteps.join(", ");
}

function exceptionFor(
  className: string,
  tokens: DesignTokens
): SpacingException | undefined {
  const utility = stripVariants(className);
  return tokens.spacingExceptions.find(
    (exception) =>
      exception.className === className ||
      exception.className === utility ||
      stripVariants(exception.className) === utility
  );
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
  for (const prefix of SPACING_PREFIXES) {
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

function isAllowedSpacingValue(value: string, tokens: DesignTokens): boolean {
  if (value === "auto" || value === "reverse") return true;
  if (value === "px") return false;
  if (value.startsWith("[") && value.endsWith("]")) return false;
  if (value.startsWith("(") && value.endsWith(")")) return false;
  return tokens.spacingSteps.includes(value);
}

function findScaleIssue(
  className: string,
  tokens: DesignTokens
): { rule: RuleId; message: string } | null {
  const allowedException = exceptionFor(className, tokens);
  if (
    allowedException &&
    (allowedException.className === className ||
      allowedException.className === stripVariants(className))
  ) {
    return null;
  }

  const utility = stripVariants(className);
  const bare = utility.startsWith("-") ? utility.slice(1) : utility;
  const [head, slash] = bare.split("/", 2);
  const roles = allowedTypeRoles(tokens);
  const weights = allowedWeights(tokens);
  const steps = allowedSpacing(tokens);

  if (head && DEFAULT_FONT_SIZES.has(head)) {
    return {
      rule: RULE.offScaleType,
      message: `"${className}" is not a type role. Use ${roles}.`,
    };
  }

  if (
    head &&
    tokens.typeRoleNames.some((role) => head === `text-${role}`) &&
    slash
  ) {
    return {
      rule: RULE.offScaleType,
      message: `"${className}" overrides a type role. Line height comes from the role.`,
    };
  }

  const arbitrarySize = /^text-\[(.+)\]$/.exec(head ?? "");
  if (
    arbitrarySize?.[1] &&
    looksLikeFontSize(arbitrarySize[1].split("/")[0] ?? "")
  ) {
    return {
      rule: RULE.offScaleType,
      message: `"${className}" is not a type role. Use ${roles}.`,
    };
  }

  if (/^text-\(length:/.test(head ?? "")) {
    return {
      rule: RULE.offScaleType,
      message: `"${className}" is not a type role. Use ${roles}.`,
    };
  }

  const weight = /^font-(.+)$/.exec(bare);
  if (
    (weight?.[1] &&
      FONT_WEIGHT_KEYWORDS.has(weight[1]) &&
      !tokens.fontWeights.includes(weight[1])) ||
    /^font-\[.+\]$/.test(bare) ||
    /^font-\(--/.test(bare)
  ) {
    return {
      rule: RULE.offScaleType,
      message: `"${className}" is not an allowed weight. Use ${weights}.`,
    };
  }

  if (tokens.fontWeights.some((name) => bare === `font-${name}`)) return null;

  if (/^leading-/.test(bare)) {
    return {
      rule: RULE.offScaleType,
      message: `"${className}" overrides a type role. Line height comes from the role.`,
    };
  }

  if (/^tracking-/.test(bare)) {
    return {
      rule: RULE.offScaleType,
      message: `"${className}" overrides a type role. Tracking comes from the role.`,
    };
  }

  const value = spacingValue(utility);
  if (value === null || !isSpacingValue(value)) return null;
  if (isAllowedSpacingValue(value, tokens)) return null;
  const related = exceptionFor(className, tokens);
  const reason = related
    ? ` "${related.className}" is a documented exception (${related.where}): ${related.reason}`
    : "";
  return {
    rule: RULE.offScaleSpacing,
    message: `"${className}" is off the spacing scale. Use ${steps}.${reason}`,
  };
}

function unknownToken(utility: string, tokens: DesignTokens): string | null {
  const color = splitColorUtility(utility);
  if (!color) return null;
  const name = color.value;
  if (tokens.colorRoles.has(name)) {
    return tokens.deprecated.has(name)
      ? `"${utility}" uses deprecated color token "${name}". ${tokens.why.get(name) ?? "Use a current color role from DESIGN.md."}`
      : null;
  }
  if (color.prefix === "text" && tokens.typeRoles.has(name)) {
    return tokens.deprecated.has(name)
      ? `"${utility}" uses deprecated type token "${name}". Use a current type role from DESIGN.md.`
      : null;
  }
  if (isKnownNonColor(color.prefix, name)) return null;
  return `"${utility}" references token "${name}", which is not in DESIGN.md. Use a color role from DESIGN.md, or add the token there and run pnpm ds:theme.`;
}

function splitColorUtility(
  utility: string
): { prefix: string; value: string } | null {
  for (const prefix of COLOR_PREFIXES) {
    if (!utility.startsWith(`${prefix}-`)) continue;
    const value = utility.slice(prefix.length + 1).replace(/\/.*$/, "");
    if (!value || value.includes("[") || value.startsWith("(")) return null;
    return { prefix, value };
  }
  return null;
}

function isKnownNonColor(prefix: string, name: string): boolean {
  if (NON_COLOR_SUFFIX.has(name) || /^\d/.test(name)) return true;
  if (/^[trblxyse](?:-|$)/.test(name) || name.startsWith("offset-"))
    return true;
  if (/^(?:size|origin|clip|blend|position)-/.test(name)) return true;
  if (/^[a-z]+-\d{2,3}$/.test(name)) return true;
  if (prefix === "text" && TEXT_NON_COLOR.has(name)) return true;
  if (
    prefix === "bg" &&
    /^(?:cover|contain|center|repeat|fixed|local|scroll|linear-|gradient-|radial|conic)/.test(
      name
    )
  ) {
    return true;
  }
  return false;
}

function rawColorFinding(
  file: string,
  line: number,
  text: string,
  tokens: DesignTokens
): Finding {
  return {
    file,
    line,
    rule: RULE.rawColor,
    text,
    message: `Raw color "${text}" is not a DESIGN.md token. ${suggestRole(text, tokens)}`,
  };
}

function suggestRole(text: string, tokens: DesignTokens): string {
  const lab = parseToLab(text);
  const exact = uniqueRoles(
    tokens.colors.filter((color) => {
      if (normalizeColor(color.value) === normalizeColor(text)) return true;
      return Boolean(
        lab && color.lab && deltaE(lab, color.lab) <= EXACT_DELTA_E
      );
    })
  );
  if (exact.length === 1) {
    const role = exact[0]!;
    return `${tokens.why.get(role) ?? ""} Use ${role}.`.trim();
  }
  if (exact.length > 1) {
    return `Matches ${exact.join(", ")}. Choose by job.`;
  }
  if (!lab) return "Use a DESIGN.md color role.";

  // Perceptual matches use the default light theme. Dark foreground is 95%
  // lightness and would otherwise collide with pale gray surfaces.
  const close = uniqueRoles(
    tokens.colors.filter(
      (color) =>
        color.theme !== "dark" && color.lab && deltaE(lab, color.lab) <= DELTA_E
    )
  );
  if (close.length === 1) {
    const role = close[0]!;
    return `${tokens.why.get(role) ?? ""} Use ${role}.`.trim();
  }
  return "Use a DESIGN.md color role.";
}

function uniqueRoles(colors: ColorRole[]): string[] {
  return [...new Set(colors.map((color) => color.role))];
}

function jsxClassNames(
  node: ts.JsxOpeningElement | ts.JsxSelfClosingElement,
  sf: ts.SourceFile
): string[] {
  const attr = jsxAttr(node, "className", sf);
  if (!attr?.initializer) return [];
  return stringsIn(attr.initializer).flatMap((value) =>
    value
      .split(/\s+/)
      .map((token) => token.trim())
      .filter(Boolean)
  );
}

function jsxStyleKeys(
  node: ts.JsxOpeningElement | ts.JsxSelfClosingElement,
  sf: ts.SourceFile
): string[] {
  const attr = jsxAttr(node, "style", sf);
  if (!attr?.initializer) return [];
  const keys: string[] = [];
  const visit = (child: ts.Node): void => {
    if (
      ts.isPropertyAssignment(child) ||
      ts.isShorthandPropertyAssignment(child)
    ) {
      keys.push(child.name.getText(sf).replaceAll(/['"]/g, ""));
    }
    ts.forEachChild(child, visit);
  };
  visit(attr.initializer);
  return keys;
}

function jsxProp(
  node: ts.JsxOpeningElement | ts.JsxSelfClosingElement,
  name: string,
  sf: ts.SourceFile
): string | null {
  const attr = jsxAttr(node, name, sf);
  if (!attr?.initializer) return null;
  if (ts.isStringLiteral(attr.initializer)) return attr.initializer.text;
  if (
    ts.isJsxExpression(attr.initializer) &&
    attr.initializer.expression &&
    ts.isStringLiteralLike(attr.initializer.expression)
  ) {
    return attr.initializer.expression.text;
  }
  return null;
}

function jsxAttr(
  node: ts.JsxOpeningElement | ts.JsxSelfClosingElement,
  name: string,
  sf: ts.SourceFile
): ts.JsxAttribute | undefined {
  return node.attributes.properties.find(
    (prop): prop is ts.JsxAttribute =>
      ts.isJsxAttribute(prop) && prop.name.getText(sf) === name
  );
}

function stringsIn(node: ts.Node): string[] {
  const values: string[] = [];
  const visit = (child: ts.Node): void => {
    if (
      ts.isStringLiteralLike(child) ||
      ts.isNoSubstitutionTemplateLiteral(child)
    ) {
      values.push(child.text);
    }
    if (ts.isTemplateExpression(child)) {
      values.push(child.head.text);
      for (const span of child.templateSpans) values.push(span.literal.text);
    }
    ts.forEachChild(child, visit);
  };
  visit(node);
  return values;
}

function literalChild(node: ts.JsxChild): string | null {
  if (ts.isJsxText(node)) {
    const text = node.text.replace(/\s+/g, " ").trim();
    return text.length > 0 ? text : null;
  }
  if (
    ts.isJsxExpression(node) &&
    node.expression &&
    ts.isStringLiteralLike(node.expression)
  ) {
    return node.expression.text;
  }
  return null;
}

function rawColorsIn(text: string): string[] {
  const found: string[] = [];
  for (const match of text.matchAll(RAW_COLOR_RE)) {
    const value = match[0];
    if (!value || /var\(--/.test(value)) continue;
    found.push(value);
  }
  return found;
}

function classTokens(text: string): string[] {
  return text
    .split(/\s+/)
    .map((token) => token.trim())
    .filter((token) => token.includes("-"));
}

function isClassContext(node: ts.Node): boolean {
  let current: ts.Node | undefined = node.parent;
  while (current) {
    if (ts.isJsxAttribute(current)) {
      const name = current.name.getText();
      return name === "className" || name === "class";
    }
    if (ts.isCallExpression(current)) {
      const callee = current.expression.getText();
      if (["cn", "cva", "clsx", "twMerge", "twJoin"].includes(callee))
        return true;
    }
    if (ts.isJsxElement(current) || ts.isJsxSelfClosingElement(current)) {
      return false;
    }
    current = current.parent;
  }
  return false;
}

function isColorAttribute(node: ts.Node): boolean {
  const attr = ts.isJsxAttribute(node.parent)
    ? node.parent
    : ts.isJsxExpression(node.parent) && ts.isJsxAttribute(node.parent.parent)
      ? node.parent.parent
      : null;
  return Boolean(
    attr && ["fill", "stroke", "color"].includes(attr.name.getText())
  );
}

function stripVariants(token: string): string {
  const value = token.replace(/^!/, "").replace(/!$/, "");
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

function parseToLab(value: string): Lab | null {
  const rgb = parseRgb(value.trim());
  return rgb ? rgbToLab(rgb) : null;
}

function parseRgb(value: string): { r: number; g: number; b: number } | null {
  const hex = /^#([0-9a-f]{3,8})$/i.exec(value);
  if (hex?.[1]) return hexToRgb(hex[1]);
  const rgb = /^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)/i.exec(
    value
  );
  if (rgb) return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]) };
  const hsl =
    /^hsla?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)%\s*[, ]\s*([\d.]+)%/i.exec(value) ??
    /^hsla?\(\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%/i.exec(value);
  if (hsl) return hslToRgb(Number(hsl[1]), Number(hsl[2]), Number(hsl[3]));
  return null;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  let value = hex;
  if (value.length === 3 || value.length === 4) {
    value = value
      .slice(0, 3)
      .split("")
      .map((char) => char + char)
      .join("");
  }
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}

function hslToRgb(
  h: number,
  s: number,
  l: number
): { r: number; g: number; b: number } {
  const sat = s / 100;
  const lig = l / 100;
  const a = sat * Math.min(lig, 1 - lig);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return lig - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
  };
  return { r: f(0) * 255, g: f(8) * 255, b: f(4) * 255 };
}

function rgbToLab(rgb: { r: number; g: number; b: number }): Lab {
  const lin = (channel: number) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  const r = lin(rgb.r);
  const g = lin(rgb.g);
  const b = lin(rgb.b);
  const x = r * 0.4124564 + g * 0.3575761 + b * 0.1804375;
  const y = r * 0.2126729 + g * 0.7151522 + b * 0.072175;
  const z = r * 0.0193339 + g * 0.119192 + b * 0.9503041;
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const fx = f(x / 0.95047);
  const fy = f(y);
  const fz = f(z / 1.08883);
  return { l: 116 * fy - 16, a: 500 * (fx - fy), b: 200 * (fy - fz) };
}

function deltaE(a: Lab, b: Lab): number {
  return Math.hypot(a.l - b.l, a.a - b.a, a.b - b.b);
}

function normalizeColor(value: string): string {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}

function lineOf(sf: ts.SourceFile, node: ts.Node): number {
  return sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1;
}

function dedupeFindings(findings: Finding[]): Finding[] {
  const seen = new Set<string>();
  return findings.filter((finding) => {
    const key = `${finding.file}:${finding.line}:${finding.rule}:${finding.text}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function formatFinding(finding: Finding): string {
  return `${finding.file}:${finding.line} ${finding.rule} ${finding.message}`;
}

function compareFindings(a: Finding, b: Finding): number {
  return (
    a.file.localeCompare(b.file) ||
    a.line - b.line ||
    a.rule.localeCompare(b.rule)
  );
}

export function readBaseline(file: string): Baseline {
  if (!existsSync(file)) return {};
  return JSON.parse(readFileSync(file, "utf8")) as Baseline;
}

export function countFindings(findings: Finding[]): Baseline {
  const baseline: Baseline = {};
  for (const finding of findings) {
    if (finding.rule === RULE.themeDrift) continue;
    baseline[finding.file] ??= {};
    baseline[finding.file]![finding.rule] ??= {};
    const bucket = baseline[finding.file]![finding.rule]!;
    bucket[finding.text] = (bucket[finding.text] ?? 0) + 1;
  }
  return baseline;
}

export function applyBaseline(
  findings: Finding[],
  baseline: Baseline,
  ci: boolean
): {
  errors: Finding[];
  nextBaseline: Baseline;
  stale: {
    file: string;
    rule: string;
    text: string;
    held: number;
    present: number;
  }[];
} {
  const present = countFindings(findings);
  const errors: Finding[] = [];
  const used = new Map<string, number>();
  for (const finding of findings) {
    if (finding.rule === RULE.themeDrift) {
      errors.push(finding);
      continue;
    }
    const key = `${finding.file}\0${finding.rule}\0${finding.text}`;
    const already = used.get(key) ?? 0;
    const allowed = baseline[finding.file]?.[finding.rule]?.[finding.text] ?? 0;
    if (already >= allowed) errors.push(finding);
    used.set(key, already + 1);
  }
  const stale: {
    file: string;
    rule: string;
    text: string;
    held: number;
    present: number;
  }[] = [];
  if (ci) {
    for (const [file, rules] of Object.entries(baseline)) {
      for (const [rule, texts] of Object.entries(rules)) {
        for (const [text, held] of Object.entries(texts)) {
          const count = present[file]?.[rule]?.[text] ?? 0;
          if (held > count)
            stale.push({ file, rule, text, held, present: count });
        }
      }
    }
  }
  return { errors, nextBaseline: present, stale };
}

export function countBaseline(baseline: Baseline): number {
  let total = 0;
  for (const rules of Object.values(baseline)) {
    for (const texts of Object.values(rules)) {
      for (const count of Object.values(texts)) total += count;
    }
  }
  return total;
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const ci = process.argv.includes("--ci");
  validate({ ci, writeBaseline: !ci })
    .then((result) => {
      process.stdout.write(result.output);
      process.exit(result.exitCode);
    })
    .catch((error: unknown) => {
      console.error(error instanceof Error ? error.message : String(error));
      process.exit(1);
    });
}
