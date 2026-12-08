export const colorGroups = [
  {
    title: "Surface",
    tokens: [
      { name: "background", className: "bg-background" },
      { name: "card", className: "bg-card" },
      { name: "popover", className: "bg-popover" },
      { name: "secondary", className: "bg-secondary" },
      { name: "muted", className: "bg-muted" },
    ],
  },
  {
    title: "Text",
    tokens: [
      { name: "foreground", className: "bg-foreground" },
      { name: "card-foreground", className: "bg-card-foreground" },
      { name: "popover-foreground", className: "bg-popover-foreground" },
      { name: "primary-foreground", className: "bg-primary-foreground" },
      { name: "secondary-foreground", className: "bg-secondary-foreground" },
      { name: "muted-foreground", className: "bg-muted-foreground" },
      { name: "accent-foreground", className: "bg-accent-foreground" },
      {
        name: "destructive-foreground",
        className: "bg-destructive-foreground",
      },
    ],
  },
  {
    title: "Accent",
    tokens: [
      { name: "primary", className: "bg-primary" },
      { name: "accent", className: "bg-accent" },
      { name: "destructive", className: "bg-destructive" },
      { name: "ring", className: "bg-ring" },
    ],
  },
  {
    title: "Border",
    tokens: [
      { name: "border", className: "bg-border" },
      { name: "input", className: "bg-input" },
    ],
  },
] as const;
