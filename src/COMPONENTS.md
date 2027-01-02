# Components

Tokens, type roles, spacing, color, documented spacing exceptions, and rationale live in `DESIGN.md`. `src/design-system/scale.ts` is generated from that document. Button, Card, AspectRatio, Divider, Logo, Container, ThemeToggle, SiteHeader, SiteFooter, Prose, PostImage, and TransformerCopyButton rules live in `src/design-system/components/*.meta.ts`.

Layers, lowest first, are `src/design-system`, `src/shared`, `src/features`, and `src/app`. A file imports only from its own layer or a lower one.

React components the Next.js app imports. Storybook-only files are not in this list. Sandbox HTML under `public/lab/sandboxes/` is not in this list. `SandboxFrame` renders that HTML.

## Chrome

- SiteHeader: fixed site header with the logo, social icon buttons from `links`, and `ThemeToggle`. `@/design-system/components/site-header`
- SiteFooter: a Design system link and social icon buttons from `links`, under a `Divider`. `@/design-system/components/site-footer`
- Logo: the header mark. Use this for the site mark. `@/design-system/components/logo`
- ThemeProvider: `next-themes` with `attribute="class"`, `defaultTheme="light"`, and `enableSystem={false}`. Mounted in `src/app/layout.tsx`. `@/shared/theme/theme-provider`
- ThemeToggle: the only theme toggle. Its accessible name is `Toggle theme`. `@/design-system/components/theme-toggle`
- renderSocialIcon: the LinkedIn, GitHub, X, and email glyphs. Use this for those four icons. `@/design-system/social-icons`

## Actions

- Button: `@/design-system/components/button`. Rules: `button.meta.ts` and the Components section of `DESIGN.md`.
- ButtonControl: a labeled `<button>` in a playground. `variant` is `primary` or `secondary`. Use `Button` outside a playground. `@/features/craft/playground`
- TransformerCopyButton: copies the nearest `pre` in an MDX code block. Prose renders it from `pre`. `@/design-system/components/transformer-copy-button`

## Layout

- Container: `mx-auto max-w-7xl` around posts, craft, lab, and projects pages. Page padding sits on a wrapper. `src/app/layout.tsx` sets `max-w-6xl` on `<body>`, and `SiteHeader` uses its own `max-w-6xl` bar. Use `Container` for a new page of that kind. `@/design-system/components/container`
- Card: `@/design-system/components/card`. Rules: `card.meta.ts` and the Components section of `DESIGN.md`.
- AspectRatio: `@/design-system/components/aspect-ratio`. Rules: `aspect-ratio.meta.ts` and the Components section of `DESIGN.md`.
- Divider: a 1px section or footer rule. `@/design-system/components/divider`. Rules: `divider.meta.ts` and the Components section of `DESIGN.md`.
- ProjectCard: a project image, title, description, and tags inside `Card`. The image frame is `aspect-video` with `next/image` `fill`. The link is `Link` from `next-view-transitions`. Use `Card` for a craft card. Use `PostImage` for an MDX image. `@/features/projects/project-card`

## Home

`src/app/page.tsx` renders these four exports from `@/features/home`.

- HeroSection: name, tagline, social `Button` links, and `InteractiveDotGrid`. `@/features/home`
- LabSection: three featured `ExhibitTile`s. `@/features/home`
- CraftSection: up to six craft cards built with `Card`. `@/features/home`
- ProjectSection: up to six `ProjectCard`s. The function in `src/features/home/sections/project-section.tsx` is named `ProjectsSection`. `@/features/home`
- InteractiveDotGrid: the hero dot field. Use `InteractiveDotGridPlayground` in a craft essay. Use `DotGridExhibit` for the lab tile. `@/features/home/components/interactive-dot-grid`

## Posts and craft pages

- PostsListPage: the posts index. Each row is `next/link` with border classes, not `Card`. `@/features/posts`
- PostsDetailPage: one post. It renders `Container` and `MDXContent`. `@/features/posts`
- CraftListPage: the craft index. Each card is `Card`. `@/features/craft`
- CraftDetailPage: one craft essay. It renders `Container` and `MDXContent`. `@/features/craft`
- MDXContent: compiles MDX in `src/features/posts` and renders it through Prose. Craft playgrounds stay on the map in `src/mdx-components.tsx`. `@/features/posts/mdx-content`
- Prose: the MDX element map for post and craft essay bodies. `@/design-system/components/prose`
- PostImage: an MDX image inside `AspectRatio`. `content/posts/hiding-scrollbars-in-tailwind.mdx` uses the tag. Use `aspect-video` on `ProjectCard` for a project image. `@/design-system/components/post-image`

Element tags `h1`, `h2`, `h3`, `p`, `a`, `ul`, `ol`, `li`, `blockquote`, `code`, `pre`, and `figure` are functions in `src/design-system/components/prose.tsx`. `pre` renders `TransformerCopyButton`.

## Craft playground

Import the shell and controls from `@/features/craft/playground`. Import a finished demo from `@/features/craft/playgrounds`.

Playground colors stay in `src/features/craft/playground-tokens.css`. `src/features/lab/exhibits/**` and `src/features/craft/playgrounds/**` are exempt from the `@shadcn/lint` rules and `pnpm ds:validate`, because exhibits recreate another product and playgrounds are essay demos.

- Playground: bordered demo shell with `title`, `description`, and `children`. `@/features/craft/playground`
- PlaygroundCanvas: the demo stage. `backgroundPattern` is `dots`, `grid`, or `none`. `@/features/craft/playground`
- PlaygroundCode: a code sample under the stage. `@/features/craft/playground`
- PlaygroundControls: the control stack. `@/features/craft/playground`
- RangeControl: one numeric range. `@/features/craft/playground`
- DualRangeControl: a min and max pair. `@/features/craft/playground`
- SelectControl: a labeled `<select>` of fixed options. There is no shared Select. `@/features/craft/playground`
- ClampedNormalizePlayground: craft essay demo of `clampedNormalize`. Use `RangeMappingExhibit` for the lab tile. `@/features/craft/playgrounds`
- DistanceTrianglePlayground: craft essay distance triangle. Use `DistanceTriangleExhibit` for the lab tile. `@/features/craft/playgrounds`
- InteractiveDotGridPlayground: craft essay dot grid. Use `InteractiveDotGrid` on the hero. Use `DotGridExhibit` for the lab tile. `@/features/craft/playgrounds`
- PopoverPlayground: craft essay for transform origin. Use `PopoverOriginExhibit` for the lab tile. `@/features/craft/playgrounds`
- ProximityReveal: craft essay proximity demo. Use `ProximityRevealExhibit` for the lab tile. `@/features/craft/playgrounds`
- TransformPlayground: craft essay CSS transform explorer. Use `TransformExhibit` for the lab tile. `@/features/craft/playgrounds`
- ToastPlayground: sonner toast demo. The MDX map registers it. No file in `content/` uses the tag. The site toaster is `Toaster` from `sonner` in `src/app/layout.tsx`. Use `ToastExhibit` for the lab tile. `@/features/craft/playgrounds`
- RippleButtonDemo: rendered by `content/craft/ripple-button.mdx`. `src/mdx-components.tsx` does not register it. Use `RippleExhibit` for the lab tile. `@/features/craft/playgrounds`

## Lab

`LabGallery` and `ExhibitTile` come from `@/features/lab`. Native exhibits are `Component` on an entry in `src/features/lab/registry.ts`. Entries with `src` and no `Component` render through `SandboxFrame`.

- LabGallery: the lab index grid. `@/features/lab`
- ExhibitTile: one lab tile. The title link is `Link` from `next-view-transitions`. `@/features/lab`
- SandboxFrame: lazy iframe for a registry `src`. Also used by `src/app/projects/[slug]/page.tsx`. `@/features/lab/sandbox-frame`
- ExhibitCode: tabbed Shiki source on a lab detail page. `@/features/lab/exhibit-code`
- DistanceTriangleExhibit: cursor distance triangle. Use `DistanceTrianglePlayground` in a craft essay. `@/features/lab/exhibits/distance-triangle-exhibit`
- RangeMappingExhibit: `clampedNormalize` on a hover. Use `ClampedNormalizePlayground` in a craft essay. `@/features/lab/exhibits/range-mapping-exhibit`
- DotGridExhibit: SVG dots scaled by proximity. Use `InteractiveDotGrid` on the hero. Use `InteractiveDotGridPlayground` in a craft essay. `@/features/lab/exhibits/dot-grid-exhibit`
- ProximityRevealExhibit: blur and lift as the cursor approaches. Use `ProximityReveal` in a craft essay. `@/features/lab/exhibits/proximity-reveal-exhibit`
- TransformExhibit: pointer position drives rotation and scale. Use `TransformPlayground` in a craft essay. `@/features/lab/exhibits/transform-exhibit`
- PopoverOriginExhibit: one animation from nine origins. Use `PopoverPlayground` in a craft essay. `@/features/lab/exhibits/popover-origin-exhibit`
- RippleExhibit: a click-point ripple. Use `RippleButtonDemo` in the craft essay. `@/features/lab/exhibits/ripple-exhibit`
- ToastExhibit: stacked notification motion. Use `ToastPlayground` for the sonner demo. The page toaster is `Toaster` from `sonner`. `@/features/lab/exhibits/toast-exhibit`
- TimerExhibit: SVG timer ring. `@/features/lab/exhibits/timer-exhibit`
- FeyChartExhibit: radar chart morph. `@/features/lab/exhibits/fey-chart-exhibit`
- LikeButtonExhibit: particle like button. `@/features/lab/exhibits/like-button-exhibit`

## Design system

`/design-system` is the kitchen sink: color, type, shape, motion, icons, and components. `/design-system/foundations`, `/design-system/components`, and `/design-system/patterns` keep the earlier docs sections. Token and usage rationale live in `DESIGN.md`.

- LogoSpecimen: the site mark with a mono label. Use `Logo` for the mark itself. `@/features/design-system/logo-specimen`
- ColorPalette: one swatch per semantic color token, usage guidance, and the WCAG 2.x contrast of the foreground and background pairs the site paints. `@/features/design-system/color-palette`
- Typography: Geist Sans, Geist Mono, the type roles, and the three weights this site uses. `@/features/design-system/typography`
- SpacingAndLayout: the spacing scale, documented exceptions, content and container widths, breakpoints, page gutters, and header spacer heights. `@/features/design-system/spacing-and-layout`
- RadiusAndShadow: one tile per radius token and per shadow token. `@/features/design-system/radius-and-shadow`
- Motion: the ease-out-quart curve and the fade-in-up animation. Each has a replay control. `@/features/design-system/motion`
- ButtonSpecimen: every Button variant and size, and a disabled Button. Use Button in the product. `@/features/design-system/button-specimen`
- CardSpecimen: each Card interaction. Use Card in the product. `@/features/design-system/card-specimen`
- Content: MDX element styles that render posts and craft essays. Headings, the paragraph, lists, the blockquote, inline code, the code block, and the article image use Prose. The code block is compiled from an inline sample with the same MDX pipeline posts use. `@/features/design-system/content`
