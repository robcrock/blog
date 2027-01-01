/**
 * Design-system validator. Tokens come from DESIGN.md. Component contracts
 * come from every *.meta.ts under src/design-system/components. Theme drift
 * reuses generateTokensCss from scripts/ds-theme.ts.
 *
 * Local: pnpm ds:validate  (updates ds-baseline.json on success)
 * CI:    pnpm ds:validate:ci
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
import { generateTokensCss, parseDesignMd } from "./ds-theme";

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
  [file: string]: {
    [rule: string]: {
      [text: string]: number;
    };
  };
};

type Yaml = string | { [key: string]: Yaml };

type ComponentMeta = {
  component: string;
  whenNotToUse: { when: string; why: string; instead: string }[];
  limits?: {
    maxLabelChars?: number;
    maxPerView?: { prop: string; value: string; max: number };
  };
  aliases?: string[];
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
  deprecated: boolean;
};

type DesignTokens = {
  colors: ColorRole[];
  colorRoles: Set<string>;
  typeRoles: Set<string>;
  rounded: Set<string>;
  shadows: Set<string>;
  spacing: Set<string>;
  deprecated: Set<string>;
  proseClasses: Set<string>;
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
  "border-x",
  "border-y",
  "border-t",
  "border-r",
  "border-b",
  "border-l",
  "border-s",
  "border-e",
  "ring",
  "ring-offset",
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
] as const;

const PALETTE_NAMES = [
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
] as const;

const PALETTE_SHADES = new Set([
  "50",
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
  "950",
]);

const DELTA_E_THRESHOLD = 3;
const EXACT_DELTA_E = 0.6;

const RAW_COLOR_RE =
  /#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b|(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch)\([^)]*\)/g;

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

  const exitCode = errors.length > 0 || stale.length > 0 ? 1 : 0;
  return {
    findings,
    errors,
    baseline: nextBaseline,
    wroteBaseline,
    exitCode,
    output: `${lines.join("\n")}\n`,
  };
}

export async function collectFindings(root: string): Promise<Finding[]> {
  const findings: Finding[] = [];
  findings.push(...checkTheme(root));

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

  const designSource = readFileSync(designPath, "utf8");
  const tokens = readDesignTokens(designSource);
  const metas = await loadMetas(root);
  const palette = loadPalette(root);

  for (const file of listUiFiles(root)) {
    const relative = normalizePath(path.relative(root, file));
    if (isFullyExempt(relative)) continue;
    if (relative.endsWith(".meta.ts")) continue;
    if (/\.test\.(ts|tsx|js|jsx)$/.test(relative)) continue;
    if (relative === "src/design-system/tokens.css") continue;
    // DESIGN.md keeps craft playground colors in this file.
    if (relative === "src/features/craft/playground-tokens.css") continue;

    const source = readFileSync(file, "utf8");
    if (relative.endsWith(".css")) {
      findings.push(...scanCss(relative, source, tokens, palette));
      continue;
    }
    findings.push(...scanSource(relative, source, tokens, metas, palette));
  }

  return dedupeFindings(findings);
}

function checkTheme(root: string): Finding[] {
  const designPath = path.join(root, "DESIGN.md");
  const tokensPath = path.join(root, "src/design-system/tokens.css");
  if (!existsSync(designPath) || !existsSync(tokensPath)) {
    return [
      {
        file: "src/design-system/tokens.css",
        line: 1,
        rule: RULE.themeDrift,
        text: "tokens.css",
        message: "Generated theme differs from DESIGN.md. Run pnpm ds:theme.",
      },
    ];
  }
  const expected = generateTokensCss(readFileSync(designPath, "utf8"));
  const committed = readFileSync(tokensPath, "utf8");
  if (committed === expected) return [];
  return [
    {
      file: "src/design-system/tokens.css",
      line: 1,
      rule: RULE.themeDrift,
      text: "tokens.css",
      message:
        "Generated theme differs from DESIGN.md. tokens.css is generated from DESIGN.md. Run pnpm ds:theme.",
    },
  ];
}

export function readDesignTokens(source: string): DesignTokens {
  const doc = parseDesignMd(source);
  if (typeof doc === "string") {
    throw new Error("DESIGN.md front matter must be a map");
  }

  const colors: ColorRole[] = [];
  const colorRoles = new Set<string>();
  const deprecated = new Set<string>();
  const why = new Map<string, string>();

  const colorNode = doc.colors;
  if (colorNode && typeof colorNode !== "string") {
    collectColors(colorNode, colors, colorRoles, deprecated, "shared");
  }

  const typeRoles = new Set<string>();
  const typeNode = doc.typography;
  if (typeNode && typeof typeNode !== "string") {
    for (const [key, value] of Object.entries(typeNode)) {
      typeRoles.add(key);
      if (key.startsWith("weight-")) typeRoles.add(key.slice("weight-".length));
      if (isDeprecated(value)) deprecated.add(key);
    }
  }

  const rounded = keysOf(doc.rounded, deprecated);
  const shadows = keysOf(doc.shadow, deprecated);
  const spacing = keysOf(doc.spacing, deprecated);
  const proseClasses = proseClassNames(source);
  collectWhy(source, why);

  return {
    colors,
    colorRoles,
    typeRoles,
    rounded,
    shadows,
    spacing,
    deprecated,
    proseClasses,
    why,
  };
}

function collectColors(
  node: { [key: string]: Yaml },
  colors: ColorRole[],
  colorRoles: Set<string>,
  deprecated: Set<string>,
  theme: ColorRole["theme"]
): void {
  for (const [key, value] of Object.entries(node)) {
    if (key === "light" || key === "dark") {
      if (typeof value !== "string") {
        collectColors(value, colors, colorRoles, deprecated, key);
      }
      continue;
    }
    if (typeof value === "string") {
      colorRoles.add(key);
      const flagged = isDeprecated(value);
      if (flagged) deprecated.add(key);
      colors.push({
        role: key,
        theme,
        value,
        lab: parseToLab(value),
        deprecated: flagged,
      });
      continue;
    }
    if (typeof value.value === "string") {
      colorRoles.add(key);
      const flagged = isDeprecated(value) || isDeprecated(value.value);
      if (flagged) deprecated.add(key);
      colors.push({
        role: key,
        theme,
        value: value.value,
        lab: parseToLab(value.value),
        deprecated: flagged,
      });
    }
  }
}

function keysOf(node: Yaml | undefined, deprecated: Set<string>): Set<string> {
  const keys = new Set<string>();
  if (!node || typeof node === "string") return keys;
  for (const [key, value] of Object.entries(node)) {
    keys.add(key);
    if (isDeprecated(value)) deprecated.add(key);
  }
  return keys;
}

function isDeprecated(value: Yaml): boolean {
  if (typeof value === "string") {
    return /\bdeprecated\b/i.test(value);
  }
  if (value.deprecated === "true" || value.deprecated === "yes") return true;
  return Object.values(value).some(
    (entry) => typeof entry === "string" && /\bdeprecated\b/i.test(entry)
  );
}

function proseClassNames(source: string): Set<string> {
  const names = new Set<string>();
  for (const match of source.matchAll(/`([^`]+)`/g)) {
    const value = match[1]?.trim();
    if (value) names.add(value);
  }
  return names;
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
  const files = globMeta(dir);
  const metas: ComponentMeta[] = [];
  for (const file of files) {
    const mod = (await import(pathToFileURL(file).href)) as Record<
      string,
      unknown
    >;
    const meta = metaFromModule(mod);
    metas.push({ ...meta, file: normalizePath(path.relative(root, file)) });
  }
  return metas;
}

function globMeta(dir: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...globMeta(full));
    else if (entry.name.endsWith(".meta.ts")) found.push(full);
  }
  return found.sort();
}

function metaFromModule(mod: Record<string, unknown>): ComponentMeta {
  const found = Object.values(mod).find((value) => {
    if (!value || typeof value !== "object") return false;
    return (
      "component" in value && "example" in value && "whenNotToUse" in value
    );
  });
  if (!found) throw new Error("meta module is missing a ComponentMeta export");
  return found as ComponentMeta;
}

function listUiFiles(root: string): string[] {
  const src = path.join(root, "src");
  if (!existsSync(src)) return [];
  return walk(src);
}

function walk(dir: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIR.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...walk(full));
    else if (SCAN_EXT.has(path.extname(entry.name))) found.push(full);
  }
  return found;
}

function scanCss(
  file: string,
  source: string,
  tokens: DesignTokens,
  palette: Map<string, Lab>
): Finding[] {
  const findings: Finding[] = [];
  const lines = source.split("\n");
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? "";
    for (const raw of rawColorsIn(line)) {
      findings.push(rawColorFinding(file, i + 1, raw, tokens, palette));
    }
    for (const className of cssClassTokens(line)) {
      findings.push(
        ...classFindings(file, i + 1, className, tokens, palette, false)
      );
    }
  }
  return findings;
}

function scanSource(
  file: string,
  source: string,
  tokens: DesignTokens,
  metas: ComponentMeta[],
  palette: Map<string, Lab>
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
      for (const raw of rawColorsIn(node.text)) {
        findings.push(rawColorFinding(file, line, raw, tokens, palette));
      }
      if (isClassContext(node) && looksLikeClassList(node.text)) {
        for (const className of classTokens(node.text)) {
          findings.push(
            ...classFindings(
              file,
              line,
              className,
              tokens,
              palette,
              isRestyleExempt(file)
            )
          );
        }
      }
    }

    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(sf);
      const line = lineOf(sf, node);
      findings.push(
        ...jsxFindings(
          file,
          line,
          tag,
          node,
          sf,
          tokens,
          metas,
          metaByName,
          replaced
        )
      );

      const meta = metaByName.get(tag);
      const maxPerView = meta?.limits?.maxPerView;
      if (meta && maxPerView) {
        const prop = jsxProp(node, maxPerView.prop, sf);
        if (prop === maxPerView.value) {
          const key = `${meta.component}:${maxPerView.prop}=${maxPerView.value}`;
          const list = perView.get(key) ?? [];
          list.push({
            line,
            text: `<${tag} ${maxPerView.prop}="${maxPerView.value}">`,
          });
          perView.set(key, list);
        }
      }
    }

    ts.forEachChild(node, visit);
  };
  visit(sf);

  for (const meta of metas) {
    const maxPerView = meta.limits?.maxPerView;
    if (!maxPerView) continue;
    const key = `${meta.component}:${maxPerView.prop}=${maxPerView.value}`;
    const hits = perView.get(key) ?? [];
    if (hits.length > maxPerView.max) {
      const extra = hits[maxPerView.max] ?? hits[0]!;
      findings.push({
        file,
        line: extra.line,
        rule: RULE.limit,
        text: extra.text,
        message: `${meta.component} with ${maxPerView.prop}="${maxPerView.value}" appears ${hits.length} times in this file; the limit is ${maxPerView.max}. ${limitFix(meta, `Keep at most ${maxPerView.max} per file.`)}`,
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
  tokens: DesignTokens,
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
    const owners = replaced.get(rawTag) ?? [];
    findings.push({
      file,
      line,
      rule: RULE.rawElement,
      text: `<${rawTag}>`,
      message: rawElementMessage(rawTag, owners),
    });
  }

  const meta = metaByName.get(tag);
  if (!meta) return findings;

  if (!isRestyleExempt(file) && meta.allowedClasses) {
    const allowed = new Set(meta.allowedClasses);
    for (const className of jsxClassNames(node, sf)) {
      const utility = stripVariants(className);
      if (!allowed.has(className) && !allowed.has(utility)) {
        findings.push({
          file,
          line,
          rule: RULE.allowedClass,
          text: className,
          message: `"${className}" is not in ${meta.component} allowedClasses (${meta.allowedClasses.join(", ") || "none"}). ${contractFix(meta, `Remove "${className}" or add a variant in the component.`)}`,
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
          message: `style key "${key}" is not in ${meta.component} allowedStyles (${meta.allowedStyles.join(", ") || "none"}). ${contractFix(meta, `Remove the ${key} style or add it to allowedStyles in ${meta.file}.`)}`,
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
            message: `${meta.component} label "${label}" is ${label.length} characters; maxLabelChars is ${maxLabelChars}. ${limitFix(meta, `shorten the label to ${maxLabelChars} characters`)}`,
          });
        }
      }
    }
  }

  void tokens;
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
    const metaBase = path.basename(meta.file).replace(/\.meta\.ts$/, "");
    return base === metaBase;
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

function rawElementMessage(element: string, owners: ComponentMeta[]): string {
  const names = owners.map((meta) => meta.component).join(" or ");
  const guidance = owners
    .map((meta) => {
      const note = meta.whenNotToUse.find(
        (entry) =>
          entry.when.toLowerCase().includes(element) ||
          entry.when.toLowerCase().includes(`<${element}`)
      );
      if (note) {
        return `${note.why} Use ${note.instead}.`;
      }
      return `Use ${meta.component}: ${meta.example}`;
    })
    .join(" ");
  return `Raw <${element}> is replaced by ${names}. ${guidance}`;
}

function classFindings(
  file: string,
  line: number,
  className: string,
  tokens: DesignTokens,
  palette: Map<string, Lab>,
  restyleExempt: boolean
): Finding[] {
  void restyleExempt;
  const findings: Finding[] = [];
  const utility = stripVariants(className);
  const paletteHit = paletteClass(utility);
  if (paletteHit) {
    findings.push(
      rawColorFinding(file, line, className, tokens, palette, paletteHit)
    );
    return findings;
  }

  const unknown = unknownToken(utility, tokens);
  if (unknown) {
    findings.push({
      file,
      line,
      rule: RULE.unknownToken,
      text: className,
      message: unknown,
    });
  }
  return findings;
}

function unknownToken(utility: string, tokens: DesignTokens): string | null {
  const color = splitColorUtility(utility);
  if (color) {
    const name = color.value;
    if (tokens.colorRoles.has(name)) {
      if (tokens.deprecated.has(name)) {
        return `"${utility}" uses deprecated color token "${name}". ${tokenWhy(tokens, name, "Use a current color role from DESIGN.md.")}`;
      }
      return null;
    }
    if (
      isPaletteName(name) ||
      isCssColorKeyword(name) ||
      isNonColorSuffix(color.prefix, name)
    ) {
      return null;
    }
    if (tokens.typeRoles.has(name) && color.prefix === "text") return null;
    return `"${utility}" references token "${name}", which is not in DESIGN.md. ${tokenWhy(tokens, name, "Use a color role from DESIGN.md, or add the token there and run pnpm ds:theme.")}`;
  }

  const textRole = /^text-(.+)$/.exec(utility);
  if (textRole?.[1]) {
    const name = textRole[1];
    if (tokens.typeRoles.has(name)) {
      if (tokens.deprecated.has(name)) {
        return `"${utility}" uses deprecated type token "${name}". ${tokenWhy(tokens, name, "Use a current type role from DESIGN.md.")}`;
      }
      return null;
    }
    if (
      tokens.colorRoles.has(name) ||
      isPaletteName(name) ||
      isTextBuiltin(name)
    ) {
      return null;
    }
    if (!isTextBuiltin(name) && !/^\d/.test(name) && name.includes("-")) {
      return `"${utility}" references token "${name}", which is not in DESIGN.md. ${tokenWhy(tokens, name, "Use a type role from DESIGN.md.")}`;
    }
  }

  const shadow = /^(?:shadow|inset-shadow)-(.+)$/.exec(utility);
  if (
    shadow?.[1] &&
    !tokens.shadows.has(shadow[1]) &&
    !tokens.proseClasses.has(utility) &&
    !tokens.colorRoles.has(shadow[1])
  ) {
    if (
      !["sm", "md", "lg", "xl", "2xl", "inner", "none", "xs"].includes(
        shadow[1]
      )
    ) {
      return `"${utility}" references shadow "${shadow[1]}", which is not in DESIGN.md. Use a shadow from DESIGN.md.`;
    }
  }

  return null;
}

function rawColorFinding(
  file: string,
  line: number,
  text: string,
  tokens: DesignTokens,
  palette: Map<string, Lab>,
  paletteName?: string
): Finding {
  const lab = paletteName
    ? (palette.get(paletteName) ?? parseToLab(paletteName))
    : parseToLab(text);
  const suggestion = suggestRole(lab, text, tokens);
  const why = suggestion.why;
  return {
    file,
    line,
    rule: RULE.rawColor,
    text,
    message: `Raw color "${text}" is not a DESIGN.md token. ${why}${suggestion.fix}`,
  };
}

function suggestRole(
  lab: Lab | null,
  text: string,
  tokens: DesignTokens
): { why: string; fix: string } {
  const exact = tokens.colors.filter((color) => {
    if (normalizeColor(color.value) === normalizeColor(text)) return true;
    return Boolean(lab && color.lab && deltaE(lab, color.lab) <= EXACT_DELTA_E);
  });
  const uniqueExact = uniqueRoles(exact);
  if (uniqueExact.length === 1) {
    const role = uniqueExact[0]!;
    return {
      why: tokenWhy(tokens, role, ""),
      fix: ` Use ${role}.`,
    };
  }
  if (uniqueExact.length > 1) {
    return {
      why: "",
      fix: `Matches ${uniqueExact.join(", ")}. Choose by job.`,
    };
  }

  if (!lab) {
    return {
      why: colorUseHint(tokens),
      fix: " Use a color role from DESIGN.md.",
    };
  }

  const close = tokens.colors
    .filter((color) => color.lab && deltaE(lab, color.lab) <= DELTA_E_THRESHOLD)
    .sort((a, b) => deltaE(lab, a.lab!) - deltaE(lab, b.lab!));
  const roles = uniqueRoles(close);
  if (roles.length === 1) {
    const role = roles[0]!;
    return {
      why: tokenWhy(tokens, role, ""),
      fix: ` Use ${role}.`,
    };
  }
  if (roles.length > 1) {
    return {
      why: "",
      fix: `Matches ${roles.join(", ")}. Choose by job.`,
    };
  }
  return {
    why: colorUseHint(tokens),
    fix: " Use a color role from DESIGN.md.",
  };
}

function uniqueRoles(colors: ColorRole[]): string[] {
  return [...new Set(colors.map((color) => color.role))];
}

function tokenWhy(
  tokens: DesignTokens,
  role: string,
  fallback: string
): string {
  return tokens.why.get(role) ?? fallback;
}

function colorUseHint(tokens: DesignTokens): string {
  const roles = [...tokens.colorRoles].sort();
  return roles.length > 0
    ? `DESIGN.md colors: ${roles.join(", ")}.`
    : "Use a color from DESIGN.md.";
}

function limitFix(meta: ComponentMeta, fallback: string): string {
  void meta;
  return fallback.endsWith(".") ? fallback : `${fallback}.`;
}

function contractFix(meta: ComponentMeta, fallback: string): string {
  void meta;
  return fallback;
}

function jsxClassNames(
  node: ts.JsxOpeningElement | ts.JsxSelfClosingElement,
  sf: ts.SourceFile
): string[] {
  const attr = node.attributes.properties.find(
    (prop) => ts.isJsxAttribute(prop) && prop.name.getText(sf) === "className"
  );
  if (!attr || !ts.isJsxAttribute(attr) || !attr.initializer) return [];
  return stringsIn(attr.initializer, sf).flatMap((value) =>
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
  const attr = node.attributes.properties.find(
    (prop) => ts.isJsxAttribute(prop) && prop.name.getText(sf) === "style"
  );
  if (!attr || !ts.isJsxAttribute(attr) || !attr.initializer) return [];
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
  const attr = node.attributes.properties.find(
    (prop) => ts.isJsxAttribute(prop) && prop.name.getText(sf) === name
  );
  if (!attr || !ts.isJsxAttribute(attr) || !attr.initializer) return null;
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

function stringsIn(node: ts.Node, sf: ts.SourceFile): string[] {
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
  void sf;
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
    if (!value) continue;
    if (/^(?:hsla?|rgba?)\(\s*var\(/i.test(value)) continue;
    if (/var\(--/.test(value)) continue;
    if (/^(?:rgba?|hsla?|hwb|oklch|oklab|lab|lch)\(\s*\)$/i.test(value))
      continue;
    found.push(value);
  }
  return found;
}

function looksLikeClassList(text: string): boolean {
  return (
    /(?:^|\s)(?:[a-z0-9-]+:)*-?[a-z]+-/.test(text) ||
    text.includes("bg-") ||
    text.includes("text-")
  );
}

function classTokens(text: string): string[] {
  return text
    .split(/\s+/)
    .map((token) => token.trim().replace(/[;{},]+$/g, ""))
    .filter((token) => token.length > 0 && /[-:]/.test(token));
}

function cssClassTokens(line: string): string[] {
  const apply = /@apply\s+([^;]+)/.exec(line);
  if (apply?.[1]) return classTokens(apply[1]);
  return [];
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
      if (["cn", "cva", "clsx", "twMerge", "twJoin"].includes(callee)) {
        return true;
      }
    }
    if (ts.isJsxElement(current) || ts.isJsxSelfClosingElement(current)) {
      return false;
    }
    current = current.parent;
  }
  return false;
}

function stripVariants(token: string): string {
  let value = token;
  if (value.startsWith("!")) value = value.slice(1);
  if (value.endsWith("!")) value = value.slice(0, -1);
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

function paletteClass(utility: string): string | null {
  const color = splitColorUtility(utility);
  if (!color) return null;
  return isPaletteName(color.value) ? color.value : null;
}

function isPaletteName(name: string): boolean {
  const parts = name.split("-");
  if (parts.length !== 2) return false;
  return (
    (PALETTE_NAMES as readonly string[]).includes(parts[0] ?? "") &&
    PALETTE_SHADES.has(parts[1] ?? "")
  );
}

function isCssColorKeyword(name: string): boolean {
  return [
    "white",
    "black",
    "transparent",
    "current",
    "inherit",
    "none",
  ].includes(name);
}

function splitColorUtility(
  utility: string
): { prefix: string; value: string } | null {
  const ordered = [...COLOR_PREFIXES].sort((a, b) => b.length - a.length);
  for (const prefix of ordered) {
    if (utility.startsWith(`${prefix}-`)) {
      const rest = utility.slice(prefix.length + 1).replace(/\/.*$/, "");
      if (!rest || rest.startsWith("[") || rest.startsWith("(")) return null;
      return { prefix, value: rest };
    }
  }
  return null;
}

function isNonColorSuffix(prefix: string, name: string): boolean {
  if (/^\d/.test(name) || name.startsWith("offset-")) return true;
  if (["x", "y", "t", "r", "b", "l", "s", "e"].includes(name)) return true;
  const shared = new Set([
    "solid",
    "dashed",
    "dotted",
    "double",
    "hidden",
    "none",
    "collapse",
    "separate",
  ]);
  if (prefix.startsWith("border") && shared.has(name)) return true;
  if (prefix === "text" && isTextBuiltin(name)) return true;
  if (prefix === "bg" && isBgBuiltin(name)) return true;
  if (prefix === "ring" && (name === "inset" || name.startsWith("offset")))
    return true;
  if (prefix === "outline" && ["none", "hidden"].includes(name)) return true;
  if (
    prefix === "decoration" &&
    [
      "solid",
      "double",
      "dotted",
      "dashed",
      "wavy",
      "auto",
      "from-font",
    ].includes(name)
  ) {
    return true;
  }
  return false;
}

function isTextBuiltin(name: string): boolean {
  return [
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
  ].includes(name);
}

function isBgBuiltin(name: string): boolean {
  return (
    [
      "auto",
      "cover",
      "contain",
      "center",
      "top",
      "bottom",
      "left",
      "right",
      "fixed",
      "local",
      "scroll",
      "repeat",
      "no-repeat",
      "repeat-x",
      "repeat-y",
      "repeat-round",
      "repeat-space",
      "none",
    ].includes(name) ||
    name.startsWith("linear-") ||
    name.startsWith("gradient-") ||
    name.startsWith("radial") ||
    name.startsWith("conic") ||
    name.startsWith("origin-") ||
    name.startsWith("clip-") ||
    name.startsWith("blend-") ||
    name.startsWith("size-") ||
    name.startsWith("position-")
  );
}

function loadPalette(root: string): Map<string, Lab> {
  const map = new Map<string, Lab>();
  const themePath = path.join(root, "node_modules/tailwindcss/theme.css");
  const fallback = path.join(defaultRoot, "node_modules/tailwindcss/theme.css");
  const file = existsSync(themePath)
    ? themePath
    : existsSync(fallback)
      ? fallback
      : null;
  if (!file) return map;
  const css = readFileSync(file, "utf8");
  for (const match of css.matchAll(/--color-([a-z]+-\d+):\s*([^;]+);/g)) {
    const name = match[1];
    const value = match[2]?.trim();
    if (!name || !value) continue;
    const lab = parseToLab(value);
    if (lab) map.set(name, lab);
  }
  return map;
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
  if (rgb) {
    return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]) };
  }
  const hsl = /^hsla?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)%\s*[, ]\s*([\d.]+)%/i.exec(
    value
  );
  if (hsl) return hslToRgb(Number(hsl[1]), Number(hsl[2]), Number(hsl[3]));
  const hslSpace = /^hsla?\(\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%/i.exec(value);
  if (hslSpace) {
    return hslToRgb(
      Number(hslSpace[1]),
      Number(hslSpace[2]),
      Number(hslSpace[3])
    );
  }
  const oklch = /^oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+|none)/i.exec(value);
  if (oklch) {
    const h = oklch[3] === "none" ? 0 : Number(oklch[3]);
    return oklchToRgb(Number(oklch[1]) / 100, Number(oklch[2]), h);
  }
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

function oklchToRgb(
  l: number,
  c: number,
  h: number
): { r: number; g: number; b: number } {
  const hr = (h * Math.PI) / 180;
  const a = c * Math.cos(hr);
  const b = c * Math.sin(hr);
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;
  const L = l_ ** 3;
  const M = m_ ** 3;
  const S = s_ ** 3;
  const r = +4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S;
  const g = -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S;
  const bl = -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S;
  const toSrgb = (channel: number) => {
    const clipped = Math.min(1, Math.max(0, channel));
    const encoded =
      clipped <= 0.0031308
        ? 12.92 * clipped
        : 1.055 * clipped ** (1 / 2.4) - 0.055;
    return encoded * 255;
  };
  return { r: toSrgb(r), g: toSrgb(g), b: toSrgb(bl) };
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
  const fy = f(y / 1);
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
  const kept: Finding[] = [];
  for (const finding of findings) {
    const key = `${finding.file}:${finding.line}:${finding.rule}:${finding.text}`;
    if (seen.has(key)) continue;
    // Palette classes are raw colors, not unknown tokens.
    if (finding.rule === RULE.unknownToken) {
      const rawKey = `${finding.file}:${finding.line}:${RULE.rawColor}:${finding.text}`;
      if (seen.has(rawKey)) continue;
    }
    seen.add(key);
    kept.push(finding);
  }
  return kept;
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
          if (held > count) {
            stale.push({ file, rule, text, held, present: count });
          }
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
      const message = error instanceof Error ? error.message : String(error);
      console.error(message);
      process.exit(1);
    });
}
