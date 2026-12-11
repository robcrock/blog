export const colorUsage = [
  "Use the page background with default text for body copy, and muted text for secondary lines such as dates and descriptions.",
  "Use the red fill for a primary action, the gray fill for tags, and a card or popover surface for those components.",
  "For small text, avoid muted text on the muted fill in light mode, white on the accent, and white on the red in dark mode, because those pairs miss AA for normal text.",
] as const;

export const typographyUsage = [
  "Use bold, tightly tracked type for page titles, and the display size only for the home name on a large screen.",
  "Use semibold for card and list titles, and muted text for descriptions.",
  "Keep the smallest size for labels and tags, and start reading text at the next size up.",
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
      <h3 className="text-muted-foreground font-mono text-xs">Usage</h3>
      <div className="mt-4 max-w-2xl space-y-2 text-sm leading-relaxed text-pretty">
        {notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </div>
    </div>
  );
}
