export const colorUsage = [
  "background and foreground are the page. body sets both. card and card-foreground are the Card surface. popover and popover-foreground are the craft popover.",
  "muted-foreground is secondary text on the page and inside cards: intros, dates, and descriptions. muted is the fill for project tags, craft media wells, and the posts-index hover.",
  "primary and primary-foreground are the red fill on the default Button, the arrow badges, and playground primary controls. secondary and secondary-foreground are craft tags. accent and accent-foreground are the ghost and outline hover, not a resting surface.",
  "destructive and destructive-foreground belong to the destructive Button, and no page renders that variant. border and input are edges. ring is the keyboard focus ring on focus-visible:ring-2.",
] as const;

export const typographyUsage = [
  "Page titles are font-bold tracking-tighter. Indexes, posts, and craft run from text-4xl to text-6xl. Lab and project details run from text-3xl to sm:text-4xl. The header wordmark runs from text-2xl to lg:text-4xl.",
  "The home name is font-bold tracking-tighter, from text-5xl to text-display. text-display is that name at xl only. MDX headings are font-bold tracking-tight, and the article h1 runs from text-3xl to lg:text-5xl.",
  "Card titles and post-row titles are font-semibold at text-base or text-lg, often tracking-tight. Secondary copy is text-sm or text-lg in muted-foreground. The hero bio is the only font-light.",
  "Geist Sans is the UI. Geist Mono is meta, tags, and code. text-xs is the minimum. Reading text starts at text-sm. Buttons, nav, and labels are font-medium.",
] as const;

export const buttonUsage = [
  "Header, footer, and hero social links, the theme switch, and the MDX copy control use ghost at icon size. An icon link passes render with next/link.",
  "The motion replay control uses outline at sm. Pages use icon and sm. default, secondary, destructive, and link have no page call site.",
  "A text navigation link is next/link. Playground actions use ButtonControl, with primary and secondary.",
  "Focus is focus-visible:ring-2 with ring-primary, or ring-destructive on the destructive variant. disabled is 50% opacity and pointer-events-none.",
] as const;

export const cardUsage = [
  "Craft cards on the home section and the craft index use hover. Project cards use hoverShadow and pass group/card. Pages pass hover or hoverShadow. none is the default and draws no ring.",
  "Pages pass a title and description as children. Titles are font-semibold. Descriptions are text-sm text-muted-foreground. Project tags sit on muted. Craft tags sit on secondary. CardHeader, CardTitle, CardDescription, CardContent, and CardFooter are unused outside Storybook.",
  "hover and hoverShadow draw ring-primary on hover and on focus-within. The link uses focus-visible:outline-hidden, so that ring is the focus indicator.",
  "Post rows are bordered links. A project image is aspect-video with next/image.",
] as const;

export function UsageNotes({ notes }: { notes: readonly string[] }) {
  return (
    <div>
      <h3 className="text-muted-foreground font-mono text-xs">Usage</h3>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-pretty">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}
