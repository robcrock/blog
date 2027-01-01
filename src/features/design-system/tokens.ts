import {
  fontWeightClass,
  typeRoleClass,
  type FontWeightName,
  type TypeRoleName,
} from "@/design-system/scale";

export const colorGroups = [
  {
    title: "Surface",
    tokens: [
      { name: "background", className: "bg-background" },
      { name: "card", className: "bg-card" },
      { name: "muted", className: "bg-muted" },
    ],
  },
  {
    title: "Text",
    tokens: [
      { name: "foreground", className: "bg-foreground" },
      { name: "primary-foreground", className: "bg-primary-foreground" },
      { name: "muted-foreground", className: "bg-muted-foreground" },
    ],
  },
  {
    title: "Accent",
    tokens: [
      { name: "primary", className: "bg-primary" },
      { name: "primary-hover", className: "bg-primary-hover" },
      { name: "link", className: "bg-link" },
      { name: "ring", className: "bg-ring" },
    ],
  },
  {
    title: "Border",
    tokens: [{ name: "border", className: "bg-border" }],
  },
] as const;

export const fontFamilies = [
  { name: "Geist Sans", className: "font-sans" },
  { name: "Geist Mono", className: "font-mono" },
] as const;

function typeRole<Role extends TypeRoleName>(role: Role) {
  return { name: typeRoleClass(role), role };
}

function fontWeight<Weight extends FontWeightName>(weight: Weight) {
  return { name: fontWeightClass(weight) };
}

export const typeRoles = [
  {
    ...typeRole("display"),
    size: "clamp(2.8865rem, 2.0421rem + 3.4641vw, 5.1598rem)",
    lineHeight: "1",
    letterSpacing: "-0.02em",
    use: "Home hero name only",
  },
  {
    ...typeRole("title"),
    size: "clamp(2.2807rem, 1.7969rem + 1.9848vw, 3.5832rem)",
    lineHeight: "1.1",
    letterSpacing: "-0.02em",
    use: "Page h1 on list and article pages, plus MDX h1",
  },
  {
    ...typeRole("heading"),
    size: "clamp(1.4238rem, 1.3108rem + 0.4635vw, 1.728rem)",
    lineHeight: "1.25",
    letterSpacing: "-0.015em",
    use: "Section headings, post titles, header name, project and lab detail h1",
  },
  {
    ...typeRole("subheading"),
    size: "1.2656rem",
    lineHeight: "1.3",
    letterSpacing: "-0.01em",
    use: "MDX h3, playground titles, design-system section titles",
  },
  {
    ...typeRole("lead"),
    size: "1.125rem",
    lineHeight: "1.55",
    letterSpacing: "0",
    use: "Intro paragraphs, MDX body, craft list card titles, CardTitle, home section labels",
  },
  {
    ...typeRole("body"),
    size: "1rem",
    lineHeight: "1.6",
    letterSpacing: "0",
    use: "Default reading text, project card titles, home craft card titles, lab exhibit tile titles",
  },
  {
    ...typeRole("ui"),
    size: "0.8889rem",
    lineHeight: "1.5",
    letterSpacing: "0",
    use: "Buttons, navigation, descriptions",
  },
  {
    ...typeRole("label"),
    size: "0.7901rem",
    lineHeight: "1.4",
    letterSpacing: "0",
    use: "Tags, captions, and mono labels",
  },
] as const;

export const fontWeights = [
  { ...fontWeight("normal"), value: "400" },
  { ...fontWeight("medium"), value: "500" },
  { ...fontWeight("bold"), value: "700" },
] as const;

export const radiusTokens = [
  { name: "--radius", value: "4px", className: "rounded" },
  { name: "--radius-sm", value: "2px", className: "rounded-sm" },
  { name: "--radius-md", value: "4px", className: "rounded-md" },
  { name: "--radius-lg", value: "8px", className: "rounded-lg" },
  { name: "--radius-none", value: "0px", className: "rounded-none" },
  { name: "--radius-full", value: "9999px", className: "rounded-full" },
] as const;

export const shadowTokens = [
  {
    name: "--shadow-subtle",
    value:
      "0px 0px 0px 1px rgba(9, 9, 11, 0.08), 0px 1px 2px -1px rgba(9, 9, 11, 0.08), 0px 2px 4px 0px rgba(9, 9, 11, 0.04)",
    className: "shadow-subtle",
  },
] as const;

export const hoverEase = {
  name: "--ease-hover",
  value: "ease",
  className: "ease-(--ease-hover)",
} as const;

export const easeOutQuart = {
  name: "--ease-out-quart",
  value: "cubic-bezier(0.165, 0.84, 0.44, 1)",
  className: "ease-(--ease-out-quart)",
} as const;

export const fadeInUp = {
  name: "--animate-fade-in-up",
  value: "fade-in-up 0.4s cubic-bezier(0.215, 0.61, 0.355, 1) both",
  className: "animate-fade-in-up",
} as const;

export const motionTokens = [hoverEase, easeOutQuart, fadeInUp] as const;

export const buttonVariantNames = [
  "default",
  "outline",
  "secondary",
  "ghost",
  "link",
] as const;

export const buttonSizeNames = [
  "default",
  "sm",
  "lg",
  "icon",
  "icon-lg",
] as const;

export const cardInteractions = ["none", "hover", "hoverShadow"] as const;
