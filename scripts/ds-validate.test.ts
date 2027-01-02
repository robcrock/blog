import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { generateScaleTs, generateTokensCss } from "./ds-theme";
import {
  collectFindings,
  countBaseline,
  readDesignTokens,
  RULE,
  validate,
} from "./ds-validate";

const repoRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const designMd = readFileSync(path.join(repoRoot, "DESIGN.md"), "utf8");

function write(root: string, relative: string, contents: string): void {
  const file = path.join(root, relative);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, contents);
}

function fixture(files: Record<string, string> = {}): string {
  const root = mkdtempSync(path.join(tmpdir(), "ds-validate-"));
  write(root, "DESIGN.md", designMd);
  write(root, "src/design-system/tokens.css", generateTokensCss(designMd));
  write(root, "src/design-system/scale.ts", generateScaleTs(designMd));
  write(
    root,
    "src/design-system/components/button.meta.ts",
    `export const buttonMeta = {
  component: "Button",
  whenNotToUse: [{ when: "A raw button", why: "Use the primitive.", instead: "<Button>" }],
  limits: { maxLabelChars: 12, maxPerView: { prop: "variant", value: "default", max: 1 } },
  replaces: ["button"],
  example: "<Button>",
  allowedClasses: ["mt-2"],
  allowedStyles: [],
};
`
  );
  write(
    root,
    "src/app/page.tsx",
    `export default function Page() {
  return <Button className="mt-2">Save</Button>;
}
`
  );
  for (const [relative, contents] of Object.entries(files)) {
    write(root, relative, contents);
  }
  return root;
}

describe("ds-validate rules", () => {
  it("passes a clean fixture", async () => {
    const root = fixture();
    const findings = await collectFindings(root);
    expect(findings).toEqual([]);
  });

  it("leaves palette classes in className to shadcn lint", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <div className="bg-gray-100" />;
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.filter((finding) => finding.rule === RULE.rawColor)
    ).toEqual([]);
  });

  it("suggests muted or nothing for gray-100, and foreground for a dark gray", async () => {
    const pale = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <div style={{ background: "#f3f4f6" }} />;
}
`,
    });
    const paleFinding = (await collectFindings(pale)).find(
      (finding) => finding.rule === RULE.rawColor
    );
    expect(paleFinding?.message).toMatch(/Raw color/);
    expect(paleFinding?.message).not.toMatch(/foreground/);
    expect(
      /Use muted\./.test(paleFinding?.message ?? "") ||
        /Use a DESIGN.md color role\./.test(paleFinding?.message ?? "")
    ).toBe(true);

    const dark = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <div style={{ color: "#1a1a1a" }} />;
}
`,
    });
    const darkFinding = (await collectFindings(dark)).find(
      (finding) => finding.rule === RULE.rawColor
    );
    expect(darkFinding?.message).toMatch(/Use foreground\./);
  });

  it("lists every matching role and asks to choose by job", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <div style={{ color: "hsl(7 57% 50%)" }} />;
}
`,
    });
    const findings = await collectFindings(root);
    const raw = findings.find((finding) => finding.rule === RULE.rawColor);
    expect(raw?.message).toMatch(/primary/);
    expect(raw?.message).toMatch(/link/);
    expect(raw?.message).toMatch(/Choose by job/);
    expect(raw?.message).not.toMatch(/Use primary\./);
  });

  it("catches a token utility that is not in DESIGN.md", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <div className="bg-destructive text-content-foo" />;
}
`,
    });
    const findings = await collectFindings(root);
    const unknown = findings.filter(
      (finding) => finding.rule === RULE.unknownToken
    );
    expect(unknown.map((finding) => finding.text).sort()).toEqual([
      "bg-destructive",
      "text-content-foo",
    ]);
  });

  it("catches a raw replaced element at a call site", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <button>Save</button>;
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.some(
        (finding) =>
          finding.rule === RULE.rawElement && finding.text === "<button>"
      )
    ).toBe(true);
  });

  it("does not flag the component file for its own replaced element", async () => {
    const root = fixture({
      "src/design-system/components/button.tsx": `export function Button() {
  return <button>Save</button>;
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.filter((finding) => finding.rule === RULE.rawElement)
    ).toEqual([]);
  });

  it("catches a label longer than maxLabelChars", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <Button>Save changes now</Button>;
}
`,
    });
    const findings = await collectFindings(root);
    const limit = findings.find((finding) => finding.rule === RULE.limit);
    expect(limit?.message).toMatch(/shorten the label to 12 characters/);
  });

  it("catches maxPerView counted per file", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return (
    <>
      <Button variant="default">One</Button>
      <Button variant="default">Two</Button>
    </>
  );
}
`,
    });
    const findings = await collectFindings(root);
    expect(findings.some((finding) => finding.rule === RULE.limit)).toBe(true);
  });

  it("catches a class outside allowedClasses", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <Button className="mt-2 px-8">Save</Button>;
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.some(
        (finding) =>
          finding.rule === RULE.allowedClass && finding.text === "px-8"
      )
    ).toBe(true);
  });

  it("catches a style key outside allowedStyles", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <Button style={{ color: "red" }}>Save</Button>;
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.some(
        (finding) =>
          finding.rule === RULE.allowedStyle && finding.text === "color"
      )
    ).toBe(true);
  });

  it("always errors when the generated theme differs from DESIGN.md", async () => {
    const root = fixture();
    write(root, "src/design-system/tokens.css", "/* drifted */\n");
    const result = await validate({
      root,
      ci: true,
      writeBaseline: false,
      baselinePath: path.join(root, "ds-baseline.json"),
    });
    expect(result.exitCode).toBe(1);
    expect(
      result.findings.some((finding) => finding.rule === RULE.themeDrift)
    ).toBe(true);
  });

  it("skips lab exhibits and craft playgrounds", async () => {
    const root = fixture({
      "src/features/lab/exhibits/demo.tsx": `export function Demo() {
  return <button style={{ color: "#c0c0c0" }}>Hi</button>;
}
`,
      "src/features/craft/playgrounds/demo.tsx": `export function Demo() {
  return <button style={{ color: "#c0c0c0" }}>Hi</button>;
}
`,
    });
    const findings = await collectFindings(root);
    expect(findings).toEqual([]);
  });

  it("does not flag a raw div", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <div>Layout</div>;
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.filter((finding) => finding.rule === RULE.rawElement)
    ).toEqual([]);
  });

  it("flags default and arbitrary font sizes, extra weights, and leading or tracking", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <div className="text-sm font-semibold leading-tight tracking-wide text-[13px]" />;
}
`,
    });
    const findings = await collectFindings(root);
    const type = findings.filter(
      (finding) => finding.rule === RULE.offScaleType
    );
    expect(type.map((finding) => finding.text).sort()).toEqual([
      "font-semibold",
      "leading-tight",
      "text-[13px]",
      "text-sm",
      "tracking-wide",
    ]);
    expect(
      type.find((finding) => finding.text === "text-sm")?.message
    ).toContain("text-ui");
    expect(
      type.find((finding) => finding.text === "font-semibold")?.message
    ).toContain("font-medium");
  });

  it("flags off-scale padding, margin, gap, and space, including variants and negatives", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <div className="p-5 md:mb-12 -mt-3 gap-6 p-4 -mt-2 mx-auto w-5" />;
}
`,
    });
    const findings = await collectFindings(root);
    const spacing = findings.filter(
      (finding) => finding.rule === RULE.offScaleSpacing
    );
    expect(spacing.map((finding) => finding.text).sort()).toEqual([
      "-mt-3",
      "gap-6",
      "md:mb-12",
      "p-5",
    ]);
    expect(
      spacing.find((finding) => finding.text === "p-5")?.message
    ).toContain("0, 1, 2, 4, 8, 16");
  });

  it("rejects a key-to-value rounded map", () => {
    const mapped = designMd.replace(
      /rounded:\n  unit: 2px\n  names: \[sm, md, lg\]\n  steps:\n    rule: double\n    from: 1\n    to: 4\n  none: 0px\n  full: 9999px/,
      `rounded:
  DEFAULT: 0.25rem
  sm: calc(0.25rem - 4px)
  md: calc(0.25rem - 2px)
  lg: 0.25rem`
    );
    expect(mapped).not.toBe(designMd);
    expect(() => readDesignTokens(mapped)).toThrow(
      /\{ unit, names, steps, none, full \}/
    );
    expect(() => generateTokensCss(mapped)).toThrow(
      /\{ unit, names, steps, none, full \}/
    );
  });

  it("rejects hand-written type role sizes", () => {
    const handwritten = designMd.replace(
      "    step: 0\n    fontWeight: 400\n    lineHeight: 1.6",
      "    fontSize: 1rem\n    fontWeight: 400\n    lineHeight: 1.6"
    );
    expect(handwritten).not.toBe(designMd);
    expect(() => readDesignTokens(handwritten)).toThrow(/hand-written size/);
    expect(() => generateTokensCss(handwritten)).toThrow(/hand-written size/);
    expect(() => generateScaleTs(handwritten)).toThrow(/hand-written size/);
  });

  it("rejects per-anchor type bases", () => {
    const fitted = designMd.replace(
      "      min: { viewport: 390px, ratio: 1.125 }",
      "      min: { viewport: 390px, base: 0.73rem, ratio: 1.125 }"
    );
    expect(fitted).not.toBe(designMd);
    expect(() => readDesignTokens(fitted)).toThrow(/must not declare a base/);
  });

  it("rejects a key-to-value spacing map", () => {
    const mapped = designMd.replace(
      /spacing:\n  unit: 0\.25rem\n  steps:\n    rule: double\n    from: 1\n    to: 16/,
      `spacing:
  "0": 0px
  "1": 0.25rem
  "2": 0.5rem
  "4": 1rem
  "8": 2rem
  "16": 4rem`
    );
    expect(mapped).not.toBe(designMd);
    expect(() => readDesignTokens(mapped)).toThrow(/\{ unit, steps \}/);
    expect(() => generateTokensCss(mapped)).toThrow(/\{ unit, steps \}/);
    expect(() => generateScaleTs(mapped)).toThrow(/\{ unit, steps \}/);
  });

  it("rejects a typed spacing steps list", () => {
    const listed = designMd.replace(
      /spacing:\n  unit: 0\.25rem\n  steps:\n    rule: double\n    from: 1\n    to: 16/,
      `spacing:
  unit: 0.25rem
  steps: [0, 1, 2, 4, 8, 16]`
    );
    expect(listed).not.toBe(designMd);
    expect(() => readDesignTokens(listed)).toThrow(/typed list/);
  });

  it("rejects a doubling rule whose to is not from × 2^n", () => {
    const unreachable = designMd.replace("    to: 16", "    to: 12");
    expect(unreachable).not.toBe(designMd);
    expect(() => readDesignTokens(unreachable)).toThrow(/from × 2\^n/);
  });

  it("honors documented spacing exceptions and quotes the reason for a near miss", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <div className="md:pt-44 pr-9 scroll-mt-28 scroll-mt-20 pt-44" />;
}
`,
    });
    const findings = await collectFindings(root);
    const spacing = findings.filter(
      (finding) => finding.rule === RULE.offScaleSpacing
    );
    expect(spacing.map((finding) => finding.text)).toEqual(["pt-44"]);
    expect(spacing[0]?.message).toContain("md:pt-44");
    expect(spacing[0]?.message).toContain("Home hero");
    expect(spacing[0]?.message).toContain(
      "Places the name in the right column against the dot grid"
    );
  });

  it("catches a class inside a template-literal interpolation", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page({ on }: { on: boolean }) {
  return <div className={\`\${on ? "p-5" : ""}\`} />;
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.some(
        (finding) =>
          finding.rule === RULE.offScaleSpacing && finding.text === "p-5"
      )
    ).toBe(true);
  });

  it("catches a class after a JSX apostrophe", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return (
    <>
      <p>Don't skip this class</p>
      <div className={'p-5 text-sm'} />
    </>
  );
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.some(
        (finding) =>
          finding.rule === RULE.offScaleSpacing && finding.text === "p-5"
      )
    ).toBe(true);
    expect(
      findings.some(
        (finding) =>
          finding.rule === RULE.offScaleType && finding.text === "text-sm"
      )
    ).toBe(true);
  });

  it("flags shadow classes that are not defined in DESIGN.md", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <div className="shadow-sm shadow-xs shadow-lg hover:shadow-md shadow-subtle shadow-none" />;
}
`,
    });
    const findings = await collectFindings(root);
    const shadows = findings.filter(
      (finding) => finding.rule === RULE.unknownShadow
    );
    expect(shadows.map((finding) => finding.text).sort()).toEqual([
      "hover:shadow-md",
      "shadow-lg",
      "shadow-sm",
      "shadow-xs",
    ]);
    expect(shadows[0]?.message).toContain("shadow-subtle");
  });

  it("flags transition duration and easing classes that do not match DESIGN.md motion", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <div className="duration-300 duration-200 duration-(--duration-hover) ease-linear ease-in-out ease-(--ease-hover) ease-(--ease-out-quart) duration-[300ms] ease-[ease]" />;
}
`,
    });
    const findings = await collectFindings(root);
    const motion = findings.filter(
      (finding) => finding.rule === RULE.offTokenMotion
    );
    expect(motion.map((finding) => finding.text).sort()).toEqual([
      "duration-300",
      "duration-[300ms]",
      "ease-in-out",
      "ease-linear",
    ]);
    expect(
      motion.find((finding) => finding.text === "duration-300")?.message
    ).toContain("duration-(--duration-hover)");
    expect(
      motion.find((finding) => finding.text === "ease-linear")?.message
    ).toContain("ease-(--ease-hover)");
  });

  it("allows DESIGN.md shadow and motion tokens, including variants", async () => {
    const root = fixture({
      "src/design-system/components/button.tsx": `export function Button() {
  return <button className="shadow-subtle transition-colors duration-(--duration-hover) ease-(--ease-hover)">Save</button>;
}
`,
      "src/app/page.tsx": `export default function Page() {
  return <div className="md:shadow-subtle hover:duration-200 ease-(--ease-out-quart)" />;
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.filter(
        (finding) =>
          finding.rule === RULE.unknownShadow ||
          finding.rule === RULE.offTokenMotion
      )
    ).toEqual([]);
  });

  it("skips shadow and motion findings in lab exhibits and craft playgrounds", async () => {
    const root = fixture({
      "src/features/lab/exhibits/demo.tsx": `export function Demo() {
  return <div className="shadow-lg duration-75 ease-linear" />;
}
`,
      "src/features/craft/playgrounds/demo.tsx": `export function Demo() {
  return <div className="shadow-lg duration-75 ease-linear" />;
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.filter(
        (finding) =>
          finding.rule === RULE.unknownShadow ||
          finding.rule === RULE.offTokenMotion
      )
    ).toEqual([]);
  });

  it("skips scale findings in lab exhibits and craft playgrounds", async () => {
    const root = fixture({
      "src/features/lab/exhibits/demo.tsx": `export function Demo() {
  return <div className="p-5 text-sm" />;
}
`,
      "src/features/craft/playgrounds/demo.tsx": `export function Demo() {
  return <div className="p-5 text-sm" />;
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.filter(
        (finding) =>
          finding.rule === RULE.offScaleSpacing ||
          finding.rule === RULE.offScaleType
      )
    ).toEqual([]);
  });
});

describe("ds-validate baseline", () => {
  it("keys by source text so inserting a line above still matches", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <button>Save</button>;
}
`,
    });
    const first = await validate({ root, writeBaseline: true });
    expect(first.exitCode).toBe(0);
    write(
      root,
      "src/app/page.tsx",
      `export default function Page() {
  const extra = true;
  return <button>Save</button>;
}
`
    );
    const second = await validate({
      root,
      ci: true,
      writeBaseline: false,
    });
    expect(second.exitCode).toBe(0);
    expect(second.errors).toEqual([]);
  });

  it("fails when a count increases", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <button>Save</button>;
}
`,
    });
    await validate({ root, writeBaseline: true });
    write(
      root,
      "src/app/page.tsx",
      `export default function Page() {
  return (
    <>
      <button>Save</button>
      <button>Save</button>
    </>
  );
}
`
    );
    const result = await validate({ root, ci: true, writeBaseline: false });
    expect(result.exitCode).toBe(1);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("fails in CI when the baseline holds more than is present", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return <button>Save</button>;
}
`,
    });
    await validate({ root, writeBaseline: true });
    write(
      root,
      "src/app/page.tsx",
      `export default function Page() {
  return <Button>Save</Button>;
}
`
    );
    const result = await validate({ root, ci: true, writeBaseline: false });
    expect(result.exitCode).toBe(1);
    expect(result.output).toMatch(/stale-baseline/);
  });

  it("lowers counts on a successful local run and deletes zeros", async () => {
    const root = fixture({
      "src/app/page.tsx": `export default function Page() {
  return (
    <>
      <button>Save</button>
      <button>Save</button>
    </>
  );
}
`,
    });
    await validate({ root, writeBaseline: true });
    write(
      root,
      "src/app/page.tsx",
      `export default function Page() {
  return <button>Save</button>;
}
`
    );
    const result = await validate({ root, writeBaseline: true });
    expect(result.exitCode).toBe(0);
    const baseline = JSON.parse(
      readFileSync(path.join(root, "ds-baseline.json"), "utf8")
    ) as Record<string, Record<string, Record<string, number>>>;
    expect(baseline["src/app/page.tsx"]?.["raw-element"]?.["<button>"]).toBe(1);
    expect(countBaseline(baseline)).toBe(1);
  });

  it("flags a raw hr and a border-t divider when Divider replaces them", async () => {
    const root = fixture({
      "src/design-system/components/divider.meta.ts": `export const dividerMeta = {
  component: "Divider",
  whenNotToUse: [],
  replaces: ["hr", "border-t"],
  example: "<Divider>",
  allowedClasses: ["flex-1"],
  allowedStyles: [],
};
`,
      "src/app/page.tsx": `export default function Page() {
  return (
    <>
      <hr />
      <div className="border-t border-border pt-4" />
      <div className="grid border-l border-t border-border" />
      <div className="rounded border border-border" />
    </>
  );
}
`,
    });
    const findings = await collectFindings(root);
    const raw = findings.filter((finding) => finding.rule === RULE.rawElement);
    expect(raw.map((finding) => finding.text).sort()).toEqual([
      "<hr>",
      "border-t",
    ]);
  });

  it("leaves lab exhibit border-t dividers exempt", async () => {
    const root = fixture({
      "src/design-system/components/divider.meta.ts": `export const dividerMeta = {
  component: "Divider",
  whenNotToUse: [],
  replaces: ["hr", "border-t"],
  example: "<Divider>",
  allowedClasses: [],
  allowedStyles: [],
};
`,
      "src/features/lab/exhibits/demo-exhibit.tsx": `export function DemoExhibit() {
  return <div className="border-t border-border" />;
}
`,
    });
    const findings = await collectFindings(root);
    expect(
      findings.filter((finding) => finding.rule === RULE.rawElement)
    ).toEqual([]);
  });
});
