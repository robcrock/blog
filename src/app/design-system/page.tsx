import Container from "@/shared/layout/container";
import { pageAlternates } from "@/shared/lib/page-alternates";

export const metadata = {
  title: "Design system",
  description: "The logo, colors, type, and components used on this site.",
  alternates: pageAlternates("/design-system"),
};

const sections = [
  { id: "logo", title: "Logo" },
  { id: "colors", title: "Colors" },
  { id: "typography", title: "Typography" },
  { id: "radius-and-shadow", title: "Radius & shadow" },
  { id: "motion", title: "Motion" },
  { id: "components", title: "Components" },
  { id: "content", title: "Content" },
] as const;

export default function DesignSystemPage() {
  return (
    <Container className="max-w-2xl pt-8 pb-20">
      <header>
        <h1 className="text-4xl font-bold tracking-tighter text-balance sm:text-5xl">
          Design system
        </h1>
        <p className="text-muted-foreground mt-4 text-lg text-pretty">
          The logo, colors, type, and components this site is built from.
        </p>
      </header>

      <div className="divide-border mt-16 divide-y">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 py-8"
          >
            <h2 className="text-xl font-medium tracking-tight">
              {section.title}
            </h2>
          </section>
        ))}
      </div>
    </Container>
  );
}
