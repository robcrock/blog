/**
 * Named type roles and weights for this site.
 * Each role carries size, line height, and tracking in `tokens.css`.
 * Tailwind's default `text-*` sizes and extra weights still compile.
 * A report-only lint check imports these lists.
 */
export const typeRoleNames = [
  "display",
  "title",
  "heading",
  "subheading",
  "lead",
  "body",
  "ui",
  "label",
] as const;

export type TypeRoleName = (typeof typeRoleNames)[number];

export const typeRoleClasses = [
  "text-display",
  "text-title",
  "text-heading",
  "text-subheading",
  "text-lead",
  "text-body",
  "text-ui",
  "text-label",
] as const;

export type TypeRoleClass = (typeof typeRoleClasses)[number];

export const fontWeightNames = ["normal", "medium", "bold"] as const;

export type FontWeightName = (typeof fontWeightNames)[number];

export const fontWeightClasses = [
  "font-normal",
  "font-medium",
  "font-bold",
] as const;

export type FontWeightClass = (typeof fontWeightClasses)[number];

export function typeRoleClass(role: TypeRoleName): TypeRoleClass {
  return `text-${role}`;
}

export function fontWeightClass(weight: FontWeightName): FontWeightClass {
  return `font-${weight}`;
}
