export function extractBlock(css: string, heading: RegExp): string {
  const match = heading.exec(css);
  if (!match) throw new Error(`Missing ${heading} in globals.css`);
  const open = css.indexOf("{", match.index);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth += 1;
    else if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) return css.slice(open + 1, i);
    }
  }
  throw new Error(`Unclosed ${heading} in globals.css`);
}
