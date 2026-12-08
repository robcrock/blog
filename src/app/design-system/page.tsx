import { ColorPalette } from "@/features/design-system/color-palette";
import { Components } from "@/features/design-system/components";
import { Content } from "@/features/design-system/content";
import { highlightedPostCode } from "@/features/design-system/highlight-post-code";
import { LogoSpecimen } from "@/features/design-system/logo-specimen";
import { Motion } from "@/features/design-system/motion";
import { RadiusAndShadow } from "@/features/design-system/radius-and-shadow";
import { Typography } from "@/features/design-system/typography";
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

function sectionBody(id: (typeof sections)[number]["id"]) {
  if (id === "logo") return <LogoSpecimen />;
  if (id === "colors") return <ColorPalette />;
  if (id === "typography") return <Typography />;
  if (id === "radius-and-shadow") return <RadiusAndShadow />;
  if (id === "motion") return <Motion />;
  if (id === "components") return <Components />;
  if (id === "content") return <Content code={highlightedPostCode} />;
  return null;
}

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
        {sections.map((section) => {
          const body = sectionBody(section.id);
          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 py-8"
            >
              <h2 className="text-xl font-medium tracking-tight">
                {section.title}
              </h2>
              {body ? <div className="mt-6">{body}</div> : null}
            </section>
          );
        })}
      </div>
    </Container>
  );
}
