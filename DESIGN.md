---
version: alpha
name: robcrock.com
description: Personal site. tokens.css is the only theme file, generated from this document.
colors:
  light:
    background: "hsl(0 0% 98%)"
    foreground: "hsl(0 0% 10%)"
    card: "hsl(0 0% 100%)"
    primary: "hsl(7 57% 50%)"
    primary-foreground: "hsl(0 0% 100%)"
    primary-hover: "hsl(7 57% 45%)"
    link: "hsl(7 57% 50%)"
    muted: "hsl(0 0% 96%)"
    muted-foreground: "hsl(0 0% 43.5%)"
    border: "hsl(0 0% 92%)"
    ring: "hsl(7 57% 53%)"
  dark:
    background: "hsl(0 0% 8%)"
    foreground: "hsl(0 0% 95%)"
    card: "hsl(0 0% 12%)"
    primary: "hsl(6 80% 48.8%)"
    primary-foreground: "hsl(0 0% 100%)"
    primary-hover: "hsl(6 80% 45%)"
    link: "hsl(6 80% 59%)"
    muted: "hsl(0 0% 18%)"
    muted-foreground: "hsl(0 0% 60%)"
    border: "hsl(0 0% 20%)"
    ring: "hsl(6 80% 60%)"
typography:
  scale:
    rule: modular
    base: 1rem
    ratio:
      min: { viewport: 390px, ratio: 1.125 }
      max: { viewport: 1440px, ratio: 1.2 }
  display:
    fontFamily: Geist Sans
    step: 9
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.02em
  title:
    fontFamily: Geist Sans
    step: 7
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  heading:
    fontFamily: Geist Sans
    step: 3
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.015em
  subheading:
    fontFamily: Geist Sans
    step: 2
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.01em
  lead:
    fontFamily: Geist Sans
    step: 1
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: Geist Sans
    step: 0
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: Geist Sans
    step: -1
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: Geist Sans
    step: -2
    fontWeight: 500
    lineHeight: 1.4
  weight-normal:
    fontFamily: Geist Sans
    fontWeight: 400
  weight-medium:
    fontFamily: Geist Sans
    fontWeight: 500
  weight-bold:
    fontFamily: Geist Sans
    fontWeight: 700
rounded:
  unit: 2px
  names: [sm, md, lg]
  steps:
    rule: double
    from: 1
    to: 4
  none: 0px
  full: 9999px
spacing:
  unit: 0.25rem
  steps:
    rule: double
    from: 1
    to: 16
spacing-exceptions:
  hero:
    className: md:pt-44
    where: Home hero
    reason: Places the name in the right column against the dot grid. Step 16 would pull the name up by 112px.
  header:
    className: pr-9
    where: Header social row
    reason: Reserves the 36px width of the overlay theme button (`size="icon"` is 36×36). Step 8 would collide; step 16 would open a larger gap.
  design-system:
    className: scroll-mt-28
    where: Design system sections
    reason: Clears the fixed header (84px from `md`) with room for the section heading. The outline activation line uses the same 112px offset.
  home:
    className: scroll-mt-20
    where: Home sections
    reason: Clears the fixed header on small screens (70px). Step 16 is 64px and would hide the section heading under the header.
scale-exemptions:
  lab-exhibits:
    path: src/features/lab/exhibits/
    where: Lab exhibits
    reason: Exhibit internals recreate another product or demo layout.
  craft-playgrounds:
    path: src/features/craft/playgrounds/
    where: Craft playgrounds
    reason: Playground demo styling recreates the essay demo.
shadow:
  subtle: "0px 0px 0px 1px rgba(9, 9, 11, 0.08), 0px 1px 2px -1px rgba(9, 9, 11, 0.08), 0px 2px 4px 0px rgba(9, 9, 11, 0.04)"
motion:
  hover:
    duration: 200ms
    timingFunction: ease
  ease-out-quart:
    duration: 200ms
    timingFunction: cubic-bezier(0.165, 0.84, 0.44, 1)
  fade-in-up:
    duration: 400ms
    timingFunction: cubic-bezier(0.215, 0.61, 0.355, 1)
---

# robcrock.com

Calm personal site: writing, craft essays, and a lab. Light and dark. Neutrals plus one red.

`src/design-system/tokens.css` is the only theme file. `scripts/ds-theme.ts` writes it from this document, and writes `src/design-system/scale.ts` from the spacing unit and steps, type roles, weights, and documented exceptions. Playground colors stay in `src/features/craft/playground-tokens.css`. Lab exhibits keep the colors of the product they recreate.

Light is the default theme. The header toggle switches to dark. There is no system-setting follow: `ThemeProvider` sets `defaultTheme` to `light` and `enableSystem` to false.

## Colors

Eleven semantic colors. Light `link` equals light `primary` (`hsl(7 57% 50%)`), so inline links and primary fills share one red. That pair is 4.53:1 on the light page background and 4.73:1 on `card`. White `primary-foreground` on `primary` is 4.73:1. Both clear WCAG AA for normal text.

Default `Button` hover used `primary` at 90% opacity. Composited on the light page that fill lightens, and white label text drops to 4.07:1. No existing token is a darker primary that still reads as the same red, so `primary-hover` is a solid darker fill: light `hsl(7 57% 45%)` keeps white text at 5.62:1, and dark `hsl(6 80% 45%)` keeps white text at 5.28:1. Dark `primary-hover` on `card` stays at 3.13:1, above the 3:1 UI-component floor.

Dark `primary` lightness is `48.8%` so white `primary-foreground` clears WCAG AA at 4.61:1. Dark `primary` on the dark page background is 3.98:1, which misses AA for text, so dark `link` is lighter. At `56.4%` it cleared AA on the page background at 4.77:1 and missed on `card` at 4.30:1. Dark `link` is now `59%`: 5.10:1 on `background` and 4.60:1 on `card`. Dark `ring` is brighter than dark `primary` (`60%` vs `48.8%`) so focus stays visible on dark surfaces: 5.24:1 on the page background and 4.73:1 on `card`. Dark `primary` on `card` is 3.59:1.

The Tailwind v4 preflight default border uses `border` (`--color-border`).

- **background**: Page canvas.
  - Use: `body`, the header bar, outline button fill.
- **foreground**: Default text.
  - Use: Headings, MDX paragraphs, card titles.
- **card**: Raised surface.
  - Use: `Card`, exhibit tiles, exhibit code chrome.
- **muted**: Subtle fill.
  - Use: Tags, secondary button, blockquote, image placeholders, inline code.
- **muted-foreground**: Secondary text.
  - Use: Dates, descriptions, captions, inactive nav.
- **primary**: Accent fill.
  - Use: Primary button rest fill, outline and ghost hover fills, `Button` and `Card` focus ring.
  - Avoid: Inline text and the copy-button icon. Use `link` for text, `primary-foreground` on a primary fill.
- **primary-foreground**: Text and icons on `primary` and `primary-hover`.
  - Use: Default `Button`, hover states on primary fills.
- **primary-hover**: Darker primary fill for default `Button` hover.
  - Use: Default `Button` hover. Keep `primary-foreground` on this fill.
  - Avoid: Rest-state fills and inline text. Use `primary` at rest, `link` for text.
- **link**: Inline text links.
  - Use: MDX anchors, hover on nav and card titles.
- **border**: Default stroke.
  - Use: Cards, lists, section rules, code chrome, and the unstyled default border.
- **ring**: Focus stroke.
  - Use: Exhibit code tabs, exhibit tile titles, playground range and select controls.

## Typography

Geist Sans for UI and reading. Geist Mono for labels and code. Line height and tracking come from the role.

Body is the 16px base; each role is a whole step on a 1.125 scale, and heading/title/display grow to a 1.2 ratio at 1440px. Line height and tracking stay per-role values because they are not a scale.

`display`, `title`, and `heading` are fluid. `heading` is fluid so project and lab detail `h1`s stay below list-page titles.

Uppercase mono labels pick up `0.05em` tracking from `.font-mono.uppercase`. Tags, captions, and other `label` text stay at the default spacing.

- **display**: Home hero name only.
  - Use: The `h1` in `HeroSection`.
  - Avoid: Any other heading. Use `title` or `heading`.
- **title**: Page `h1` on list and article pages.
  - Use: Posts, craft, lab, projects, and design-system `h1`s, plus MDX `h1`.
- **heading**: Section titles, post titles on the posts index, the header name, MDX `h2`, project and lab detail `h1`s.
- **subheading**: MDX `h3`, playground titles, design-system section titles.
- **lead**: Intro paragraphs, MDX body, craft list card titles, `CardTitle`, home section labels, lab chapter titles.
- **body**: Default reading text. Project card titles, home craft card titles, lab exhibit tile titles, large `Button` label.
- **ui**: Buttons, navigation, descriptions, dates.
- **label**: Tags, captions, mono labels, small `Button` label.
- **normal** (400): Body copy.
- **medium** (500): Controls, tags, nav.
- **bold** (700): Titles.

## Layout

Padding, margin, gap, and space use 0 as the reset, then steps that double from 1 to 16, and each value is that step times the 4px unit. Width, height, size, inset, and content widths stay off that list. `pnpm ds:validate` reads those steps, the type roles, the weights, and the documented exceptions from this document.

Documented spacing exceptions and the reason each value stays live in the `spacing-exceptions` frontmatter.

Lab exhibits (`src/features/lab/exhibits/`) and craft playgrounds (`src/features/craft/playgrounds/`) keep their recreated classes as groups.

## Elevation, shape, motion

- **shadow-subtle**: Named shadow in the theme. Use on `Button`, `Card`, and the popover exhibit. Ghost and link buttons use no shadow.
- **rounded**: Named radii double from `sm` to `lg`, each size is its step times the 2px unit, `rounded` uses the `md` length, and `none` and `full` are the fixed ends.
- **hover**: `color`, `background-color`, `opacity`, and `box-shadow` at `200ms ease`. Classes `duration-(--duration-hover)` and `ease-(--ease-hover)`.
- **ease-out-quart**: Entering and moving elements. Class `ease-(--ease-out-quart)`.
- **fade-in-up**: `0.4s` enter animation.

## Components

Reusable components live in `src/design-system/components/`. Button, Card, AspectRatio, Divider, Logo, Container, ThemeToggle, SiteHeader, SiteFooter, Prose, PostImage, and TransformerCopyButton each have a metadata file next to the component. Read that file for when not to use the component, limits, allowed classes, and the example.

Button `variant` is `default`, `outline`, `secondary`, `ghost`, or `link`. `size` is `default`, `sm`, `lg`, `icon`, or `icon-lg`. `icon` is 36×36px with a 20px icon. `icon-lg` is 40×40px with a 24px icon. Add a variant in `button.tsx`. Header, footer, and hero icon links, the theme toggle, and the MDX copy control use Button. An icon link that should look like Button passes `render={<Link href="..." />}` from `next/link`. `ButtonControl` is the labeled `<button>` inside a craft playground.

Card `interaction` is `none` or `interactive`. Linked cards use `interactive`. Both pass children. The file also exports `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter`. Stories assemble those parts. No page imports them.

AspectRatio is a `relative w-full` div with an `aspectRatio` style. Default `ratio` is `16 / 9`. `PostImage` sets `ratio={16 / 9}`. `ProjectCard` uses `aspect-video` and does not use this component.

Divider is a 1px `bg-border` rule. Call sites may pass `flex-1` to stretch it in a section header, and `self-center` to align it in that row. Use it for footer edges, article footers, preview toolbars, previous and next navigation, exhibit tile captions, and the hairline beside a section title. Do not use it for the lab gallery lattice (`border-l border-t` on the grid) or for a full box border.

Logo is the site mark. SiteHeader sets its size with `h-13.5 w-13.5 md:h-17 md:w-17`.

Container is `mx-auto max-w-7xl`. Call sites may add the narrower design-system column classes. Page padding stays on a wrapper around Container. The root layout body stays `max-w-6xl`.

ThemeToggle is the only theme control. Its accessible name is `Toggle theme`.

SiteHeader is the fixed site chrome: Logo, the site name, social icon buttons, and ThemeToggle. Call sites pass `links`. The design-system specimen renders SiteHeader inside a relatively positioned, overflow-clipped frame.

SiteFooter is the site-wide footer under a Divider: a Design system link and social icon buttons. Call sites pass `links`.

Prose is the MDX element map for post and craft essay bodies: headings, paragraphs, links, lists, blockquotes, inline code, code blocks, figures, and PostImage. `MDXContent` compiles the source in `src/features/posts` and renders it through this map. Craft playgrounds are registered on top of the map in `src/mdx-components.tsx`.

PostImage is an MDX article image inside AspectRatio at `16 / 9`.

TransformerCopyButton copies the nearest `pre` in an MDX code block. Prose renders it from `pre`.

`SOCIAL_LINKS` lives in `src/shared/lib/constants.ts`. `renderSocialIcon` lives in `src/design-system/social-icons.tsx` and draws the LinkedIn, GitHub, X, and email glyphs.

`ThemeProvider` uses `attribute="class"` and is mounted in `src/app/layout.tsx`.
