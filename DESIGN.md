---
version: alpha
name: robcrock.com
description: Personal site. tokens.css is the only theme file, generated from this document.
colors:
  gray-200: "#e5e7eb"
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

`src/design-system/tokens.css` is the only theme file. `scripts/ds-theme.ts` writes it from this document. Playground colors stay in `src/features/craft/playground-tokens.css`. Lab exhibits keep the colors of the product they recreate.

## Colors

- **background**: Page canvas.
  - Use: `body`, the header bar, outline button fill.
- **foreground**: Default text.
  - Use: Headings, MDX paragraphs, card titles.
- **card**: Raised surface.
  - Use: `Card`, exhibit code chrome.
- **muted**: Subtle fill.
  - Use: Tags, secondary button, blockquote, image placeholders.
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
  - Use: Cards, lists, section rules, code chrome.
- **ring**: Focus stroke on code tabs and playground ranges.
  - Use: `exhibit-code`, range controls.
- **gray-200**: Unstyled default border in `globals.css`.
  - Use: The preflight fallback when no border color class is set.
  - Avoid: `border-gray-200` on components. Use `border`.

## Typography

Geist Sans for UI and reading. Geist Mono for labels and code. Line height and tracking come from the role. Uppercase mono labels pick up `0.05em` from the theme.

- **display**: Home hero name only.
  - Use: The `h1` in `HeroSection`.
  - Avoid: Any other heading. Use `title` or `heading`.
- **title**: Page `h1` on list and article pages.
- **heading**: Section titles, the header name, project and lab detail `h1`s.
- **subheading**: MDX `h3`, playground titles, design-system section titles.
- **lead**: Intro paragraphs, card titles, MDX body.
- **body**: Default reading text, project and craft card titles.
- **ui**: Buttons, navigation, descriptions.
- **label**: Tags, captions, mono labels.
- **normal** (400): Body copy.
- **medium** (500): Controls, tags, nav.
- **bold** (700): Titles.

## Layout

Padding, margin, gap, and space use `0` (reset) plus `1 2 4 8 16`. Width, height, size, inset, and content widths stay off that list.

Documented spacing exceptions: `md:pt-44` (home hero), `pr-9` (header social row), `scroll-mt-28` (design-system sections), `scroll-mt-20` (home sections).

## Elevation, shape, motion

- **shadow-subtle**: Named shadow in the theme. Use on the popover exhibit.
- **shadow-sm** / **shadow-xs**: Current `Button`, `Card`, and card-hover classes.
- **rounded** / **rounded-lg**: `0.25rem`. **rounded-sm** and **rounded-md** derive from `--radius`. **rounded-full**: pills and tags.
- **hover**: `color`, `background-color`, and `opacity` at `200ms ease`.
- **ease-out-quart**: Entering and moving elements. Class `ease-(--ease-out-quart)`.
- **fade-in-up**: `0.4s` enter animation.
