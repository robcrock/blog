export const colorUsage = [
  "Use the page background with default text for body copy, and muted text for secondary lines such as dates and descriptions.",
  "Use the red fill for a primary action, the gray fill for tags, and a card surface for those components.",
  "Use the link color for inline text links.",
  "Muted text on the muted fill, and white on the red, meet AA for normal text in both modes.",
] as const;

export const typographyUsage = [
  "Use display only for the home hero name. Use title for a page h1, and heading for section titles, the header name, and project or lab detail h1s.",
  "Use subheading when a heading must stay smaller than a section title, such as an MDX h3. Use lead for intros and card titles, body for reading text, ui for controls, and label for tags.",
  "Use bold for titles, medium for controls, and normal for body copy. Line height and tracking come from the role. Uppercase mono labels pick up wider tracking from the design system.",
] as const;


export const buttonUsage = [
  "Use ghost icon buttons for header, footer, and other icon controls, and outline for a secondary action such as replay.",
  "Don't use a button for navigation; use a link.",
  "Focus shows as a primary ring, and a disabled button is 50% opacity and not focusable.",
] as const;

export const cardUsage = [
  "Use hover for a craft card and hoverShadow for a project card.",
  "Don't use a card for a post row or for the project image.",
  "Focus shows as a primary ring when the link inside the card is focused.",
] as const;

export function UsageNotes({ notes }: { notes: readonly string[] }) {
  return (
    <div>
      <h3 className="text-muted-foreground font-mono text-label">Usage</h3>
      <div className="text-ui mt-4 max-w-2xl space-y-2 text-pretty">
        {notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </div>
  );
}
