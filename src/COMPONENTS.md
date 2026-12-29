# Components

React components the Next.js app imports. Storybook-only files are not in this list. Sandbox HTML under `public/lab/sandboxes/` is not in this list. `SandboxFrame` renders that HTML.

## Chrome

- Header: fixed site header with the logo, social icon buttons, and `ThemeSwitcher`. `@/shared/layout/header`
- Footer: a Design system link and social icon buttons on a top border. `@/shared/layout/footer`
- Logo: the header mark. Use this for the site mark. `@/shared/brand/logo`
- ThemeProvider: `next-themes` with `attribute="class"`, `defaultTheme="light"`, and `enableSystem={false}`. Mounted in `src/app/layout.tsx`. `@/shared/theme/theme-provider`
- ThemeSwitcher: the only theme toggle. Its accessible name is `Toggle theme`. `@/shared/theme/theme-switcher`
- renderSocialIcon: the LinkedIn, GitHub, X, and email icons for `SOCIAL_LINKS`. Use this for those four icons. `@/shared/lib/social-icons`

## Actions

- Button: header, footer, and hero icon links, the theme toggle, and the MDX copy control. `variant` is `default`, `destructive`, `outline`, `secondary`, `ghost`, or `link`. `size` is `default`, `sm`, `lg`, `icon`, or `icon-lg`. `icon` is 36×36px with a 20px icon. `icon-lg` is 40×40px with a 24px icon. Use `next/link` for a text navigation link. Use `ButtonControl` inside a craft playground. Pass `render={<Link href="..." />}` from `next/link` for an icon link. `@/design-system/components/button`
- ButtonControl: a labeled `<button>` in a playground. `variant` is `primary` or `secondary`. Use `Button` outside a playground. `@/features/craft/playground`
- TransformerCopyButton: copies the nearest `pre` in an MDX code block. `src/mdx-components.tsx` renders it from `pre`. `@/features/posts/transformer-copy-button`

## Layout

- Container: `mx-auto max-w-7xl` around posts, craft, lab, and projects pages. `src/app/layout.tsx` sets `max-w-6xl` on `<body>`, and `Header` uses its own `max-w-6xl` bar. Use `Container` for a new page of that kind. `@/shared/layout/container`
- Card: rounded `bg-card` surface. `interaction` is `none`, `hover`, or `hoverShadow`. Craft cards use `hover`. `ProjectCard` uses `hoverShadow`. Both pass children. The file also exports `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter`. No page imports those parts. Use `ProjectCard` for a project. Use the posts-index `next/link` row for a post. `@/design-system/components/card`
- AspectRatio: a `relative w-full` div with an `aspectRatio` style. Default `ratio` is `16 / 9`. `PostImage` sets `ratio={16 / 9}`. Use `aspect-video` on `ProjectCard`, which does not use this component. `@/design-system/components/aspect-ratio`
- ProjectCard: a project image, title, description, and tags inside `Card`. The image frame is `aspect-video` with `next/image` `fill`. The link is `Link` from `next-view-transitions`. Use `Card` for a craft card. Use `PostImage` for an MDX image. `@/features/projects/project-card`

## Home

`src/app/page.tsx` renders these four exports from `@/features/home`.

- HeroSection: name, tagline, social `Button` links, and `InteractiveDotGrid`. The name uses `text-display`. That role is for this hero only. `@/features/home`
- LabSection: three featured `ExhibitTile`s. `@/features/home`
- CraftSection: up to six craft cards built with `Card`. `@/features/home`
- ProjectSection: up to six `ProjectCard`s. The function in `src/features/home/sections/project-section.tsx` is named `ProjectsSection`. `@/features/home`
- InteractiveDotGrid: the hero dot field. Use `InteractiveDotGridPlayground` in a craft essay. Use `DotGridExhibit` for the lab tile. `@/features/home/components/interactive-dot-grid`

## Posts and craft pages

- PostsListPage: the posts index. Each row is `next/link` with border classes, not `Card`. `@/features/posts`
- PostsDetailPage: one post. It renders `Container` and `MDXContent`. `@/features/posts`
- CraftListPage: the craft index. Each card is `Card`. `@/features/craft`
- CraftDetailPage: one craft essay. It renders `Container` and `MDXContent`. `@/features/craft`
- MDXContent: compiled MDX with the map from `src/mdx-components.tsx`. `@/features/posts/mdx-content`
- PostImage: an MDX image inside `AspectRatio`. `content/posts/hiding-scrollbars-in-tailwind.mdx` uses the tag. Use `aspect-video` on `ProjectCard` for a project image. `@/features/posts/post-image`
- SandpackEditor: a `@codesandbox/sandpack-react` editor registered on the MDX map. No file in `content/` uses the tag. `@/features/posts/sandpack-editor`

Element tags `h1`, `h2`, `h3`, `p`, `a`, `ul`, `ol`, `li`, `blockquote`, `code`, `pre`, and `figure` are functions in `src/mdx-components.tsx`. There is no separate typography component. `pre` renders `TransformerCopyButton`.

## Craft playground

Import the shell and controls from `@/features/craft/playground`. Import a finished demo from `@/features/craft/playgrounds`.

Playground colors are `--color-playground-*` on `html` in `src/features/craft/playground-tokens.css`. Craft playgrounds only. `design-system/no-raw-values` is an error. `src/features/lab/exhibits/**` is exempt, because those colors recreate another product.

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

`/design-system` is About. `/design-system/foundations`, `/design-system/components`, and `/design-system/patterns` render the sections below.

- LogoSpecimen: the site mark with a mono label. Use `Logo` for the mark itself. `@/features/design-system/logo-specimen`
- ColorPalette: one swatch per semantic color token, usage guidance, and the WCAG 2.x contrast of the foreground and background pairs the site paints. Each swatch uses that token's color. Ratios are computed from committed token channels. A test checks those channels against `src/design-system/tokens.css`. `@/features/design-system/color-palette`
- Typography: Geist Sans, Geist Mono, the type roles, the three weights this site uses, and guidance for which role and weight to pick. `@/features/design-system/typography`
- SpacingAndLayout: the spacing scale (`0` reset plus `1 2 3 4 6 8 12 16 20`), documented exceptions, content and container widths, breakpoints, page gutters, and header spacer heights. Each spacing step is a bar of that step. `@/features/design-system/spacing-and-layout`
- RadiusAndShadow: one tile per radius token and per shadow token. Each tile uses that token. The shadow tile is `bg-card`, the surface `shadow-subtle` is used on. `@/features/design-system/radius-and-shadow`
- Motion: `--ease-out-quart` and the fade-in-up animation. Each has a replay control. `@/features/design-system/motion`
- ButtonSpecimen: every Button variant and size, and a disabled Button, with a mono label and guidance for which variant to use. Use Button in the product. `@/features/design-system/button-specimen`
- CardSpecimen: each Card interaction, with a mono label and guidance for which interaction to use. Card specimens use short title and description copy. Use Card in the product. `@/features/design-system/card-specimen`
- Content: article text as posts render it. Headings, the paragraph, lists, the blockquote, and inline code use the map in `src/mdx-components.tsx`. The code block is the compiled `content/design-system/code-sample.mdx` sample, rendered with the same `getMDXComponent` runtime posts use. `@/features/design-system/content`
