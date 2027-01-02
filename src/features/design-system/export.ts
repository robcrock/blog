import { scaleGroupExemptions, spacingExceptions } from "@/design-system/scale";
import { SITE_URL } from "@/shared/lib/constants";

import { designSystemPages } from "./catalog";
import { colorChannels, type ColorChannelName } from "./color-channels";
import {
  contrastRows,
  formatRatio,
  meetsAaLarge,
  meetsAaNormal,
} from "./contrast";
import {
  breakpoints,
  contentWidths,
  headerSpacers,
  pageGutter,
  readingMeasure,
  spacingScale,
  spacingUnit,
} from "./spacing-tokens";
import { fontFamilies, fontWeights, typeRoles } from "./tokens";
import {
  aspectRatioUsage,
  buttonUsage,
  cardUsage,
  colorUsage,
  containerUsage,
  dividerUsage,
  logoUsage,
  postImageUsage,
  proseUsage,
  siteFooterUsage,
  siteHeaderUsage,
  spacingUsage,
  themeToggleUsage,
  transformerCopyButtonUsage,
  typographyUsage,
} from "./usage-notes";

const DESIGN_SYSTEM_PATH = "/design-system";

type ThemeName = keyof typeof colorChannels;

export type DesignSystemColorToken = {
  property: string;
  channels: string;
  hsl: string;
};

function themeColors(theme: ThemeName) {
  const channels = colorChannels[theme];
  return Object.fromEntries(
    (Object.keys(channels) as ColorChannelName[]).map((name) => {
      const value = channels[name];
      return [
        name,
        {
          property: `--${name}`,
          channels: value,
          hsl: `hsl(${value})`,
        } satisfies DesignSystemColorToken,
      ];
    })
  );
}

function catalogSlug(path: string): string {
  if (path === DESIGN_SYSTEM_PATH) return "about";
  return path.slice(`${DESIGN_SYSTEM_PATH}/`.length);
}

function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

const siteRoutes = [
  {
    title: "Home",
    path: "/",
    description: "Personal website of Robert Crocker.",
  },
  {
    title: "Posts",
    path: "/posts",
    description:
      "Writing on frontend development, design, and user interfaces.",
  },
  {
    title: "Craft",
    path: "/craft",
    description: "Interactive experiments in interface design.",
  },
  {
    title: "Lab",
    path: "/lab",
    description: "Animation and interaction studies.",
  },
  {
    title: "Work",
    path: "/projects",
    description: "Frontend Mentor projects.",
  },
] as const;

function markdownLink(
  title: string,
  path: string,
  description: string
): string {
  return `- [${title}](${absoluteUrl(path)}): ${description}`;
}

export function buildDesignSystemTokens() {
  return {
    metadata: {
      name: "robcrock.com design system",
      siteUrl: SITE_URL,
      designSystemUrl: absoluteUrl(DESIGN_SYSTEM_PATH),
    },
    colors: {
      light: themeColors("light"),
      dark: themeColors("dark"),
      contrast: contrastRows.map((row) => ({
        foreground: row.foreground,
        background: row.background,
        sampleClass: row.sampleClass,
        light: {
          ratio: row.light,
          formatted: formatRatio(row.light),
          meetsAaNormal: meetsAaNormal(row.light),
          meetsAaLarge: meetsAaLarge(row.light),
        },
        dark: {
          ratio: row.dark,
          formatted: formatRatio(row.dark),
          meetsAaNormal: meetsAaNormal(row.dark),
          meetsAaLarge: meetsAaLarge(row.dark),
        },
      })),
    },
    typography: {
      families: fontFamilies,
      roles: typeRoles,
      weights: fontWeights,
    },
    spacingAndLayout: {
      spacingUnit,
      spacingScale,
      spacingExceptions,
      scaleGroupExemptions,
      contentWidths,
      readingMeasure,
      breakpoints,
      pageGutter,
      headerSpacers,
    },
    usage: {
      color: colorUsage,
      typography: typographyUsage,
      spacing: spacingUsage,
      button: buttonUsage,
      card: cardUsage,
      aspectRatio: aspectRatioUsage,
      divider: dividerUsage,
      logo: logoUsage,
      container: containerUsage,
      themeToggle: themeToggleUsage,
      siteHeader: siteHeaderUsage,
      siteFooter: siteFooterUsage,
      prose: proseUsage,
      postImage: postImageUsage,
      transformerCopyButton: transformerCopyButtonUsage,
    },
    pages: designSystemPages.map((page) => ({
      slug: catalogSlug(page.path),
      title: page.title,
      group: catalogSlug(page.path),
      path: page.path,
      description: page.description,
    })),
  };
}

export function buildLlmsTxt(): string {
  return [
    "# robcrock.com",
    "",
    "> Personal website of Robert Crocker, with the design system behind the site.",
    "",
    "## Design system",
    "",
    ...designSystemPages.map((page) =>
      markdownLink(page.title, page.path, page.description)
    ),
    markdownLink(
      "Tokens",
      "/design-system/tokens.json",
      "Machine-readable color, type, spacing, and usage tokens."
    ),
    "",
    "## Site",
    "",
    ...siteRoutes.map((route) =>
      markdownLink(route.title, route.path, route.description)
    ),
    "",
  ].join("\n");
}
