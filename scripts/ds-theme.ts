/**
 * Reads DESIGN.md and writes src/design-system/tokens.css and
 * src/design-system/scale.ts. tokens.css is the only theme. scale.ts is the
 * spacing, type, and exception data the docs app imports. Run after editing
 * DESIGN.md.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const designPath = path.join(root, "DESIGN.md");
const tokensPath = path.join(root, "src/design-system/tokens.css");
const scalePath = path.join(root, "src/design-system/scale.ts");

const COLOR_ROLES = [
  "border",
  "background",
  "foreground",
  "primary",
  "primary-foreground",
  "link",
  "muted",
  "muted-foreground",
  "card",
  "ring",
] as const;

const TYPE_ROLES = [
  "display",
  "title",
  "heading",
  "subheading",
  "lead",
  "body",
  "ui",
  "label",
] as const;

export type Yaml = string | Yaml[] | { [key: string]: Yaml };

export type SpacingRule = {
  unit: string;
  unitAmount: number;
  unitSuffix: string;
  steps: number[];
};

export type RoundedSize = {
  name: string;
  step: number;
  length: string;
};

export type RoundedRule = {
  unit: string;
  unitAmount: number;
  unitSuffix: string;
  names: string[];
  steps: number[];
  sizes: RoundedSize[];
  none: string;
  full: string;
  defaultName: string;
  defaultLength: string;
};

const LENGTH_UNIT_RE = /^(\d+(?:\.\d+)?)(px|rem|em)$/;
const SPACING_SHAPE_MESSAGE =
  "DESIGN.md spacing must be { unit, steps }. Declare the unit and the steps so every spacing value is step × unit.";
const ROUNDED_SHAPE_MESSAGE =
  "DESIGN.md rounded must be { unit, names, steps, none, full }. Declare the unit and the doubling steps so every named radius is step × unit.";
const ROUNDED_KEYS = ["unit", "names", "steps", "none", "full"] as const;

export function parseDesignMd(source: string): Yaml {
  const match = /^---\n([\s\S]*?)\n---/.exec(source);
  if (!match?.[1]) throw new Error("DESIGN.md is missing YAML front matter");
  return parseYaml(match[1]);
}

export function readSpacingRule(doc: Yaml): SpacingRule {
  if (typeof doc === "string" || Array.isArray(doc)) {
    throw new Error("DESIGN.md front matter must be a map");
  }
  const spacing = doc.spacing;
  if (!spacing || typeof spacing === "string" || Array.isArray(spacing)) {
    throw new Error(SPACING_SHAPE_MESSAGE);
  }
  const keys = Object.keys(spacing);
  if (
    keys.length !== 2 ||
    !keys.includes("unit") ||
    !keys.includes("steps")
  ) {
    throw new Error(SPACING_SHAPE_MESSAGE);
  }

  const unit = readPositiveLength(spacing.unit, "spacing.unit");

  return {
    unit: unit.value,
    unitAmount: unit.amount,
    unitSuffix: unit.suffix,
    steps: [0, ...readDoublingSteps(spacing.steps, "spacing.steps")],
  };
}

export function readRoundedRule(doc: Yaml): RoundedRule {
  if (typeof doc === "string" || Array.isArray(doc)) {
    throw new Error("DESIGN.md front matter must be a map");
  }
  const rounded = doc.rounded;
  if (!rounded || typeof rounded === "string" || Array.isArray(rounded)) {
    throw new Error(ROUNDED_SHAPE_MESSAGE);
  }
  const keys = Object.keys(rounded);
  if (
    keys.length !== ROUNDED_KEYS.length ||
    ROUNDED_KEYS.some((key) => !keys.includes(key))
  ) {
    throw new Error(ROUNDED_SHAPE_MESSAGE);
  }

  const unit = readPositiveLength(rounded.unit, "rounded.unit");
  const names = readRoundedNames(rounded.names);
  const steps = readDoublingSteps(rounded.steps, "rounded.steps");
  if (names.length !== steps.length) {
    throw new Error(
      "DESIGN.md rounded.names must list one name for each doubling step."
    );
  }

  const sizes = names.map((name, index) => {
    const step = steps[index]!;
    return {
      name,
      step,
      length: unitLength(step, unit.amount, unit.suffix),
    };
  });
  const lengths = sizes.map((size) => size.length);
  if (new Set(lengths).size !== lengths.length) {
    throw new Error("DESIGN.md rounded named sizes must be distinct.");
  }
  if (sizes.some((size) => size.length === "0px" || size.step <= 0)) {
    throw new Error("DESIGN.md rounded named sizes must be non-zero.");
  }

  const none = readFixedEnd(rounded.none, "rounded.none");
  const full = readFixedEnd(rounded.full, "rounded.full");
  if (none !== "0px") {
    throw new Error("DESIGN.md rounded.none must be 0px.");
  }
  if (full === "0px") {
    throw new Error("DESIGN.md rounded.full must be a positive length.");
  }

  const defaultSize =
    sizes.find((size) => size.name === "md") ?? sizes[Math.floor(sizes.length / 2)];
  if (!defaultSize) {
    throw new Error("DESIGN.md rounded.names must include at least one size.");
  }

  return {
    unit: unit.value,
    unitAmount: unit.amount,
    unitSuffix: unit.suffix,
    names,
    steps,
    sizes,
    none,
    full,
    defaultName: defaultSize.name,
    defaultLength: defaultSize.length,
  };
}

function readRoundedNames(namesNode: Yaml | undefined): string[] {
  if (!Array.isArray(namesNode) || namesNode.length === 0) {
    throw new Error(
      "DESIGN.md rounded.names must be a list of named sizes such as [sm, md, lg]."
    );
  }
  const names = namesNode.map((name, index) => {
    if (typeof name !== "string" || !/^[a-z][a-z0-9]*$/.test(name)) {
      throw new Error(
        `DESIGN.md rounded.names[${index}] must be a lowercase size name.`
      );
    }
    return name;
  });
  if (new Set(names).size !== names.length) {
    throw new Error("DESIGN.md rounded.names must be unique.");
  }
  return names;
}

function readPositiveLength(
  value: Yaml | undefined,
  pathLabel: string
): { value: string; amount: number; suffix: string } {
  if (typeof value !== "string") {
    throw new Error(`DESIGN.md ${pathLabel} must be a single positive length`);
  }
  const unitMatch = LENGTH_UNIT_RE.exec(value.trim());
  const amount = unitMatch?.[1] ? Number(unitMatch[1]) : NaN;
  const suffix = unitMatch?.[2];
  if (!unitMatch || !suffix || !(amount > 0)) {
    throw new Error(`DESIGN.md ${pathLabel} must be a single positive length`);
  }
  return { value: value.trim(), amount, suffix };
}

function readFixedEnd(value: Yaml | undefined, pathLabel: string): string {
  if (typeof value !== "string") {
    throw new Error(`DESIGN.md ${pathLabel} must be a length`);
  }
  const trimmed = value.trim();
  if (trimmed === "0" || trimmed === "0px") return "0px";
  const parsed = readPositiveLength(trimmed, pathLabel);
  return parsed.value;
}

function readDoublingSteps(
  stepsNode: Yaml | undefined,
  pathLabel: string
): number[] {
  if (Array.isArray(stepsNode)) {
    throw new Error(
      `DESIGN.md ${pathLabel} must be a doubling rule { rule, from, to }, not a typed list.`
    );
  }
  if (!stepsNode || typeof stepsNode === "string") {
    throw new Error(
      `DESIGN.md ${pathLabel} must be a doubling rule { rule, from, to }.`
    );
  }
  const keys = Object.keys(stepsNode);
  if (
    keys.length !== 3 ||
    !keys.includes("rule") ||
    !keys.includes("from") ||
    !keys.includes("to")
  ) {
    throw new Error(
      `DESIGN.md ${pathLabel} must be a doubling rule { rule, from, to }.`
    );
  }
  if (stepsNode.rule !== "double") {
    throw new Error(`DESIGN.md ${pathLabel}.rule must be "double".`);
  }
  const from = readPositiveInteger(stepsNode.from, `${pathLabel}.from`);
  const to = readPositiveInteger(stepsNode.to, `${pathLabel}.to`);
  if (!landsOnDoubling(from, to)) {
    throw new Error(
      `DESIGN.md ${pathLabel}.to must equal from × 2^n so doubling from \`from\` lands exactly on \`to\`.`
    );
  }

  const steps: number[] = [];
  for (let step = from; step <= to; step *= 2) {
    steps.push(step);
  }
  return steps;
}

function readPositiveInteger(value: Yaml | undefined, pathLabel: string): number {
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) {
    throw new Error(`DESIGN.md ${pathLabel} must be a positive integer.`);
  }
  return Number(value);
}

function landsOnDoubling(from: number, to: number): boolean {
  if (to < from) return false;
  let current = from;
  while (current < to) {
    current *= 2;
  }
  return current === to;
}

export function spacingLength(step: number, rule: SpacingRule): string {
  if (step === 0) return "0px";
  return unitLength(step, rule.unitAmount, rule.unitSuffix);
}

export function radiusLength(step: number, rule: RoundedRule): string {
  return unitLength(step, rule.unitAmount, rule.unitSuffix);
}

function unitLength(
  step: number,
  unitAmount: number,
  unitSuffix: string
): string {
  const amount = Math.round(step * unitAmount * 1000) / 1000;
  return `${amount}${unitSuffix}`;
}

export function generateTokensCss(source: string): string {
  const doc = parseDesignMd(source);
  if (typeof doc === "string" || Array.isArray(doc))
    throw new Error("DESIGN.md front matter must be a map");

  const colors = asMap(doc.colors, "colors");
  const light = asMap(colors.light, "colors.light");
  const dark = asMap(colors.dark, "colors.dark");
  const type = asMap(doc.typography, "typography");
  const rounded = readRoundedRule(doc);
  const motion = asMap(doc.motion, "motion");
  const shadow = asMap(doc.shadow, "shadow");
  const ease = asMap(motion["ease-out-quart"], "motion.ease-out-quart");
  const fade = asMap(motion["fade-in-up"], "motion.fade-in-up");
  const shadowSubtle = asString(shadow.subtle, "shadow.subtle");

  const colorTheme = COLOR_ROLES.map(
    (role) => `  --color-${role}: hsl(var(--${role}));`
  ).join("\n");

  const typeTheme = TYPE_ROLES.map((role) => {
    const token = asMap(type[role], `typography.${role}`);
    const size = asString(token.fontSize, `typography.${role}.fontSize`);
    const lineHeight = asString(
      token.lineHeight,
      `typography.${role}.lineHeight`
    );
    const tracking = token.letterSpacing
      ? `\n  --text-${role}--letter-spacing: ${asString(token.letterSpacing, `typography.${role}.letterSpacing`)};`
      : "";
    return `  --text-${role}: ${size};\n  --text-${role}--line-height: ${lineHeight};${tracking}`;
  }).join("\n\n");

  const lightVars = COLOR_ROLES.map(
    (role) =>
      `    --${role}: ${hslChannels(asString(light[role], `colors.light.${role}`))};`
  ).join("\n");
  const darkVars = COLOR_ROLES.map(
    (role) =>
      `    --${role}: ${hslChannels(asString(dark[role], `colors.dark.${role}`))};`
  ).join("\n");

  const spacing = readSpacingRule(doc);
  const radius = rounded.defaultLength;
  const radiusTokens = [
    ...rounded.sizes
      .slice()
      .reverse()
      .map((size) => `  --radius-${size.name}: ${size.length};`),
    `  --radius-none: ${rounded.none};`,
    `  --radius-full: ${rounded.full};`,
  ].join("\n");
  const easeValue = asString(
    ease.timingFunction,
    "motion.ease-out-quart.timingFunction"
  );
  const fadeDuration = cssDuration(
    asString(fade.duration, "motion.fade-in-up.duration")
  );
  const fadeEase = asString(
    fade.timingFunction,
    "motion.fade-in-up.timingFunction"
  );

  return `/* Generated by scripts/ds-theme.ts from DESIGN.md. Do not edit. */
@theme inline {
  /* Semantic colors. Each maps to hsl(var(--role)) so .dark can swap channels. */
${colorTheme}
}

@theme {
  --font-sans: var(--font-geist-sans), sans-serif;
  --font-mono: var(--font-geist-mono), monospace;

  --spacing: ${spacing.unit};

  /* Type roles. display, title, and heading are fluid. heading stays below title. */
${typeTheme}

${radiusTokens}

  --shadow-subtle: ${shadowSubtle};

  --animate-fade-in-up: fade-in-up ${fadeDuration} ${fadeEase} both;

  @keyframes fade-in-up {
    0% {
      opacity: 0;
      transform: translateY(20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
}

@layer base {
  :root {
    /* Light is the default theme. */
${lightVars}

    --radius: ${radius};

    --ease-out-quart: ${easeValue};
  }

  .dark {
${darkVars}
  }

  /* Wider tracking is for uppercase mono labels only. */
  .font-mono.uppercase {
    letter-spacing: 0.05em;
  }
}
`;
}

export function generateScaleTs(source: string): string {
  const doc = parseDesignMd(source);
  if (typeof doc === "string" || Array.isArray(doc)) {
    throw new Error("DESIGN.md front matter must be a map");
  }

  const spacing = readSpacingRule(doc);
  const spacingSteps = spacing.steps;
  const spacingScaleSteps = spacingSteps.filter((step) => step !== 0);

  const type = asMap(doc.typography, "typography");
  const typeRoleNames = Object.keys(type).filter(
    (key) => !key.startsWith("weight-")
  );
  const fontWeightNames = Object.keys(type)
    .filter((key) => key.startsWith("weight-"))
    .map((key) => key.slice("weight-".length));
  if (typeRoleNames.length === 0) {
    throw new Error("DESIGN.md typography must define at least one type role");
  }
  if (fontWeightNames.length === 0) {
    throw new Error("DESIGN.md typography must define weight-* entries");
  }

  const exceptions = asMap(doc["spacing-exceptions"], "spacing-exceptions");
  const spacingExceptions = Object.values(exceptions).map((entry, index) => {
    const item = asMap(entry, `spacing-exceptions[${index}]`);
    return {
      className: asString(
        item.className,
        `spacing-exceptions[${index}].className`
      ),
      where: asString(item.where, `spacing-exceptions[${index}].where`),
      reason: asString(item.reason, `spacing-exceptions[${index}].reason`),
    };
  });

  const exemptions = asMap(doc["scale-exemptions"], "scale-exemptions");
  const scaleGroupExemptions = Object.values(exemptions).map((entry, index) => {
    const item = asMap(entry, `scale-exemptions[${index}]`);
    return {
      path: asString(item.path, `scale-exemptions[${index}].path`),
      where: asString(item.where, `scale-exemptions[${index}].where`),
      reason: asString(item.reason, `scale-exemptions[${index}].reason`),
    };
  });

  const typeRoleClasses = typeRoleNames.map((role) => `text-${role}`);
  const fontWeightClasses = fontWeightNames.map((weight) => `font-${weight}`);

  return `/* Generated by scripts/ds-theme.ts from DESIGN.md. Do not edit. */

/**
 * Base spacing unit. Every spacing value is step × this unit.
 * Tailwind \`p-N\` is \`calc(var(--spacing) * N)\`.
 */
export const spacingUnit = ${quoteTs(spacing.unit)};

const spacingUnitAmount = ${spacing.unitAmount};
const spacingUnitSuffix = ${quoteTs(spacing.unitSuffix)};

/**
 * Length for a spacing step: step × unit. Step 0 is 0px.
 */
export function spacingLength(step: number): string {
  if (step === 0) return "0px";
  const amount = Math.round(step * spacingUnitAmount * 1000) / 1000;
  return \`\${amount}\${spacingUnitSuffix}\`;
}

/**
 * Allowed padding, margin, gap, and space steps for this site.
 * \`0\` is a reset. Tailwind's default spacing utilities still compile.
 */
export const spacingSteps = ${formatNumberArray(spacingSteps)} as const;

export type SpacingStep = (typeof spacingSteps)[number];

export const spacingScaleSteps = ${formatNumberArray(spacingScaleSteps)} as const;

export function isSpacingStep(value: string | number): boolean {
  if (typeof value === "string" && value.trim() === "") return false;
  const step = typeof value === "number" ? value : Number(value);
  return (
    Number.isFinite(step) && (spacingSteps as readonly number[]).includes(step)
  );
}

/**
 * Off-scale spacing that stays because moving it would break layout.
 */
export const spacingExceptions = ${formatConstArray(spacingExceptions)} as const;

/**
 * Lab exhibit internals and playground demo styling keep default
 * Tailwind classes so those recreations stay unchanged.
 */
export const scaleGroupExemptions = ${formatConstArray(scaleGroupExemptions)} as const;

/**
 * Named type roles and weights for this site.
 * Each role carries size, line height, and tracking in \`tokens.css\`.
 * Tailwind's default \`text-*\` sizes and extra weights still compile.
 */
export const typeRoleNames = ${formatStringArray("typeRoleNames", typeRoleNames)} as const;

export type TypeRoleName = (typeof typeRoleNames)[number];

export const typeRoleClasses = ${formatStringArray("typeRoleClasses", typeRoleClasses)} as const;

export type TypeRoleClass = (typeof typeRoleClasses)[number];

export const fontWeightNames = ${formatStringArray("fontWeightNames", fontWeightNames)} as const;

export type FontWeightName = (typeof fontWeightNames)[number];

export const fontWeightClasses = ${formatStringArray("fontWeightClasses", fontWeightClasses)} as const;

export type FontWeightClass = (typeof fontWeightClasses)[number];

export function typeRoleClass(role: TypeRoleName): TypeRoleClass {
  return \`text-\${role}\`;
}

export function fontWeightClass(weight: FontWeightName): FontWeightClass {
  return \`font-\${weight}\`;
}
`;
}

export function checkTokensCss(
  source = readFileSync(designPath, "utf8"),
  committed = readFileSync(tokensPath, "utf8")
): void {
  const expected = generateTokensCss(source);
  if (committed !== expected) {
    throw new Error(
      "src/design-system/tokens.css does not match DESIGN.md. Run pnpm ds:theme to regenerate."
    );
  }
}

export function checkScaleTs(
  source = readFileSync(designPath, "utf8"),
  committed = readFileSync(scalePath, "utf8")
): void {
  const expected = generateScaleTs(source);
  if (committed !== expected) {
    throw new Error(
      "src/design-system/scale.ts does not match DESIGN.md. Run pnpm ds:theme to regenerate."
    );
  }
}

export function writeTokensCss(
  source = readFileSync(designPath, "utf8")
): string {
  const css = generateTokensCss(source);
  writeFileSync(tokensPath, css);
  writeFileSync(scalePath, generateScaleTs(source));
  return css;
}

const PRINT_WIDTH = 80;

function formatNumberArray(values: number[]): string {
  return `[${values.join(", ")}]`;
}

function formatStringArray(name: string, values: string[]): string {
  const inline = `[${values.map((value) => quoteTs(value)).join(", ")}]`;
  const line = `export const ${name} = ${inline} as const;`;
  if (line.length <= PRINT_WIDTH) return inline;
  return `[\n${values.map((value) => `  ${quoteTs(value)},`).join("\n")}\n]`;
}

function formatConstArray(entries: { [key: string]: string }[]): string {
  if (entries.length === 0) return "[]";
  const body = entries
    .map((entry) => {
      const fields = Object.entries(entry)
        .map(([key, value]) => formatObjectField(key, value))
        .join("\n");
      return `  {\n${fields}\n  }`;
    })
    .join(",\n");
  return `[\n${body},\n]`;
}

function formatObjectField(key: string, value: string): string {
  const quoted = quoteTs(value);
  const inline = `    ${key}: ${quoted},`;
  if (inline.length <= PRINT_WIDTH) return inline;
  return `    ${key}:\n      ${quoted},`;
}

function quoteTs(value: string): string {
  if (value.includes('"') && !value.includes("'")) {
    return `'${value.replaceAll("\\", "\\\\").replaceAll("'", "\\'")}'`;
  }
  return JSON.stringify(value);
}

function hslChannels(value: string): string {
  const wrapped = /^hsl\(\s*(.+)\s*\)$/.exec(value.trim());
  const channels = wrapped?.[1] ?? value.trim();
  if (!/^[\d.]+\s+[\d.]+%\s+[\d.]+%$/.test(channels)) {
    throw new Error(`Expected HSL channels, got ${value}`);
  }
  return channels;
}

function cssDuration(value: string): string {
  const ms = /^(\d+)ms$/.exec(value);
  if (!ms?.[1]) return value;
  const amount = Number(ms[1]);
  return amount % 1000 === 0 ? `${amount / 1000}s` : `${amount / 1000}s`;
}

function asMap(
  value: Yaml | undefined,
  pathLabel: string
): { [key: string]: Yaml } {
  if (!value || typeof value === "string" || Array.isArray(value)) {
    throw new Error(`DESIGN.md ${pathLabel} must be a map`);
  }
  return value;
}

function asString(value: Yaml | undefined, pathLabel: string): string {
  if (typeof value !== "string") {
    throw new Error(`DESIGN.md ${pathLabel} must be a string`);
  }
  return value;
}

function parseYamlValue(rest: string): Yaml {
  const trimmed = rest.trim();
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    const inner = trimmed.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(",").map((item) => unquote(item.trim()));
  }
  return unquote(trimmed);
}

function parseYaml(source: string): Yaml {
  const lines = source.split("\n");
  const root: { [key: string]: Yaml } = {};
  const stack: { indent: number; map: { [key: string]: Yaml } }[] = [
    { indent: -1, map: root },
  ];

  for (const raw of lines) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    const indent = raw.match(/^ */)?.[0].length ?? 0;
    const line = raw.trim();
    const pair = /^([^:]+):\s*(.*)$/.exec(line);
    if (!pair?.[1]) throw new Error(`Cannot parse YAML line: ${raw}`);
    const key = unquote(pair[1].trim());
    const rest = pair[2] ?? "";

    while (stack.length > 1 && indent <= stack[stack.length - 1]!.indent) {
      stack.pop();
    }
    const parent = stack[stack.length - 1]!.map;

    if (rest === "") {
      const child: { [key: string]: Yaml } = {};
      parent[key] = child;
      stack.push({ indent, map: child });
    } else {
      parent[key] = parseYamlValue(rest);
    }
  }

  return root;
}

function unquote(value: string): string {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  if (process.argv.includes("--check")) {
    try {
      checkTokensCss();
      checkScaleTs();
      console.log("tokens.css and scale.ts match DESIGN.md");
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(message);
      process.exit(1);
    }
  } else {
    writeTokensCss();
    console.log(`Wrote ${path.relative(root, tokensPath)}`);
    console.log(`Wrote ${path.relative(root, scalePath)}`);
  }
}
