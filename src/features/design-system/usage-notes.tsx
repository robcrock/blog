export const colorUsage = [
  "Use the page background with default text for body copy, and muted text for secondary lines such as dates and descriptions.",
  "Use the red fill for a primary action, the gray fill for tags, and a card surface for those components.",
  "Use the link color for inline text links.",
  "Muted text on the muted fill, and white on the red, meet AA for normal text in both modes.",
] as const;

export const typographyUsage = [
  "Use display only for the home hero name. Use title for a page h1, and heading for section titles, the header name, and project or lab detail h1s.",
  "Use subheading when a heading must stay smaller than a section title, such as an MDX h3. Use lead for intros, MDX body, and craft list card titles. Use body for reading text, project card titles, home craft card titles, and lab exhibit tile titles. Use ui for controls, and label for tags.",
  "Use bold for titles, medium for controls, and normal for body copy. Line height and tracking come from the role. Uppercase mono labels pick up wider tracking from the design system.",
] as const;

export const spacingUsage = [
  "Use 1, 2, 4, 8, or 16 for padding, margin, gap, and space. Use 0 to reset those values. Tailwind's other spacing utilities still compile.",
  "Keep width, height, size, inset, and content widths off this list. Header spacer heights stay `h-17.5` and `md:h-21`.",
  "Leave a documented exception when a value clears the fixed header or reserves a control's size. Lab exhibit internals and craft playground demos keep their recreated classes as a group.",
] as const;

export const buttonUsage = [
  "Use ghost icon buttons for header, footer, and other icon controls, and outline for a secondary action such as replay.",
  "Don't use a button for navigation; use a link.",
  "Focus shows as a primary ring, and a disabled button is 50% opacity and not focusable.",
] as const;

export const cardUsage = [
  "Use interactive when the card is a link or otherwise responds to hover and keyboard focus.",
  "Don't use a card for a post row or for the project image.",
  "Focus shows as a primary ring when the link inside the card is focused.",
] as const;

export const aspectRatioUsage = [
  "Use AspectRatio for an MDX image frame. Default ratio is 16 / 9.",
  "Don't use AspectRatio for a project card image; that frame is aspect-video.",
] as const;

export const dividerUsage = [
  "Use Divider for a section rule, a footer edge, or a separator above previous and next links.",
  "Don't use Divider for a tile lattice or a full box border.",
] as const;

export const logoUsage = [
  "Use Logo for the site mark in SiteHeader.",
  "Don't use Logo for a social icon.",
] as const;

export const containerUsage = [
  "Use Container for posts, craft, lab, and projects pages.",
  "Don't use Container for the site chrome bar; that bar is max-w-6xl.",
] as const;

export const themeToggleUsage = [
  "Use ThemeToggle as the only light and dark control. Its accessible name is Toggle theme.",
  "Don't add a second theme control.",
] as const;

export const siteHeaderUsage = [
  "Use SiteHeader once, in the root layout.",
  "Don't add primary nav labels to the header.",
] as const;

export const siteFooterUsage = [
  "Use SiteFooter once, in the root layout, under the page content.",
  "Don't use SiteFooter for previous and next article links.",
] as const;

export const proseUsage = [
  "Use Prose and the MDX element map for post and craft essay bodies.",
  "Don't use Prose for a page title, a list row, or card copy.",
] as const;

export const postImageUsage = [
  "Use PostImage for an MDX article image inside AspectRatio.",
  "Don't use PostImage for a project card image.",
] as const;

export const transformerCopyButtonUsage = [
  "Use TransformerCopyButton on an MDX code block.",
  "Don't use TransformerCopyButton for a header icon or a labeled action.",
] as const;

export function UsageNotes({ notes }: { notes: readonly string[] }) {
  return (
    <div>
      <h3 className="text-muted-foreground text-label font-mono">Usage</h3>
      <div className="text-ui mt-4 max-w-2xl space-y-2 text-pretty">
        {notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </div>
  );
}
