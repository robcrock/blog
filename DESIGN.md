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
    link: "hsl(6 80% 56.4%)"
    muted: "hsl(0 0% 18%)"
    muted-foreground: "hsl(0 0% 60%)"
    border: "hsl(0 0% 20%)"
    ring: "hsl(6 80% 60%)"
typography:
  display:
    fontFamily: Geist Sans
    fontSize: clamp(3rem, 1.25rem + 5.5vw, 5.25rem)
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.02em
  title:
    fontFamily: Geist Sans
    fontSize: clamp(2.25rem, 1.25rem + 3.5vw, 3.75rem)
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  heading:
    fontFamily: Geist Sans
    fontSize: clamp(1.5rem, 1.35rem + 0.6vw, 1.875rem)
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.015em
  subheading:
    fontFamily: Geist Sans
    fontSize: 1.25rem
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.01em
  lead:
    fontFamily: Geist Sans
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: Geist Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: Geist Sans
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.5
  label:
    fontFamily: Geist Sans
    fontSize: 0.75rem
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
  DEFAULT: 0.25rem
  sm: calc(0.25rem - 4px)
  md: calc(0.25rem - 2px)
  lg: 0.25rem
spacing:
  "0": 0px
  "1": 0.25rem
  "2": 0.5rem
  "4": 1rem
  "8": 2rem
  "16": 4rem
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

`src/design-system/tokens.css` is the only theme file. `scripts/ds-theme.ts` writes it from this document, and writes `src/design-system/scale.ts` from the spacing steps, type roles, weights, and documented exceptions. Playground colors stay in `src/features/craft/playground-tokens.css`. Lab exhibits keep the colors of the product they recreate.

Light is the default theme. The header toggle switches to dark. There is no system-setting follow: `ThemeProvider` sets `defaultTheme` to `light` and `enableSystem` to false.

## Colors

Ten semantic colors. Light `link` equals light `primary` (`hsl(7 57% 50%)`), so inline links and primary fills share one red. That pair is 4.53:1 on the light page background and 4.73:1 for white `primary-foreground` on `primary`, both WCAG AA for normal text.

Dark `primary` lightness is `48.8%` so white `primary-foreground` clears WCAG AA at 4.61:1. Dark `primary` on the dark page background is 3.98:1, which misses AA for text, so dark `link` is lighter (`56.4%`) and clears AA on that background at 4.77:1. Dark `ring` is brighter than dark `primary` (`60%` vs `48.8%`) so focus stays visible on dark surfaces: 5.24:1 on the page background and 4.73:1 on `card`. Dark `primary` on `card` is 3.59:1.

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
  - Use: Primary button, hover fills, `Button` and `Card` focus ring.
  - Avoid: Inline text and the copy-button icon. Use `link` for text, `primary-foreground` on a primary fill.
- **primary-foreground**: Text and icons on `primary`.
  - Use: Default `Button`, hover states on primary fills.
- **link**: Inline text links.
  - Use: MDX anchors, hover on nav and card titles.
- **border**: Default stroke.
  - Use: Cards, lists, section rules, code chrome, and the unstyled default border.
- **ring**: Focus stroke.
  - Use: Exhibit code tabs, exhibit tile titles, playground range and select controls.

## Typography

Geist Sans for UI and reading. Geist Mono for labels and code. Line height and tracking come from the role.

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

Padding, margin, gap, and space use `0` (reset) plus `1 2 4 8 16`. Width, height, size, inset, and content widths stay off that list. `pnpm ds:validate` reads those steps, the type roles, the weights, and the documented exceptions from this document.

Documented spacing exceptions, with the reason each value stays:

- `md:pt-44` (home hero): Places the name in the right column against the dot grid. Step 16 would pull the name up by 112px.
- `pr-9` (header social row): Reserves the 36px width of the overlay theme button (`size="icon"` is 36×36). Step 8 would collide; step 16 would open a larger gap.
- `scroll-mt-28` (design-system sections): Clears the fixed header (84px from `md`) with room for the section heading. The outline activation line uses the same 112px offset.
- `scroll-mt-20` (home sections): Clears the fixed header on small screens (70px). Step 16 is 64px and would hide the section heading under the header.

Lab exhibits (`src/features/lab/exhibits/`) and craft playgrounds (`src/features/craft/playgrounds/`) keep their recreated classes as groups.

## Elevation, shape, motion

- **shadow-subtle**: Named shadow in the theme. Use on the popover exhibit.
- **shadow-sm** / **shadow-xs**: Current `Button`, `Card`, and card-hover classes.
- **rounded** / **rounded-lg**: `0.25rem`. **rounded-sm** and **rounded-md** derive from `--radius`. **rounded-full**: pills and tags.
- **hover**: `color`, `background-color`, and `opacity` at `200ms ease`.
- **ease-out-quart**: Entering and moving elements. Class `ease-(--ease-out-quart)`.
- **fade-in-up**: `0.4s` enter animation.

## Components

Reusable components live in `src/design-system/components/`. Button, Card, and AspectRatio each have a metadata file next to the component: `button.meta.ts`, `card.meta.ts`, and `aspect-ratio.meta.ts`. Read that file for when not to use the component, limits, allowed classes, and the example.

Button `variant` is `default`, `outline`, `secondary`, `ghost`, or `link`. `size` is `default`, `sm`, `lg`, `icon`, or `icon-lg`. `icon` is 36×36px with a 20px icon. `icon-lg` is 40×40px with a 24px icon. Add a variant in `button.tsx`. Header, footer, and hero icon links, the theme toggle, and the MDX copy control use Button. An icon link that should look like Button passes `render={<Link href="..." />}` from `next/link`. `ButtonControl` is the labeled `<button>` inside a craft playground.

Card `interaction` is `none`, `hover`, or `hoverShadow`. Craft cards use `hover`. Project cards use `hoverShadow`. Both pass children. The file also exports `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter`. Stories assemble those parts. No page imports them.

AspectRatio is a `relative w-full` div with an `aspectRatio` style. Default `ratio` is `16 / 9`. `PostImage` sets `ratio={16 / 9}`. `ProjectCard` uses `aspect-video` and does not use this component.

`ThemeProvider` uses `attribute="class"` and is mounted in `src/app/layout.tsx`.
