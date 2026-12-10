import { ColorPalette } from "@/features/design-system/color-palette";
import { Components } from "@/features/design-system/components";
import { Content } from "@/features/design-system/content";
import { LogoSpecimen } from "@/features/design-system/logo-specimen";
import { Motion } from "@/features/design-system/motion";
import { RadiusAndShadow } from "@/features/design-system/radius-and-shadow";
import { Typography } from "@/features/design-system/typography";
import Container from "@/shared/layout/container";
import { pageAlternates } from "@/shared/lib/page-alternates";
import { cn } from "@/shared/lib/utils";

export const metadata = {
  title: "Design system",
  description: "The logo, colors, type, and components used on this site.",
  alternates: pageAlternates("/design-system"),
};

const sections = [
  { id: "logo", title: "Logo", group: "Foundations" },
  { id: "colors", title: "Colors", group: "Foundations" },
  { id: "typography", title: "Typography", group: "Foundations" },
  { id: "radius-and-shadow", title: "Radius & shadow", group: "Foundations" },
  { id: "motion", title: "Motion", group: "Foundations" },
  { id: "components", title: "Components", group: "Components" },
  { id: "content", title: "Article", group: "Patterns" },
] as const;

const groupHeadingClass = "text-2xl font-semibold tracking-tight";
const sectionHeadingClass = "text-xl font-medium tracking-tight";
const linkClass =
  "text-primary underline underline-offset-4 wrap-anywhere hover:decoration-2";

function sectionBody(id: (typeof sections)[number]["id"]) {
  if (id === "logo") return <LogoSpecimen />;
  if (id === "colors") return <ColorPalette />;
  if (id === "typography") return <Typography />;
  if (id === "radius-and-shadow") return <RadiusAndShadow />;
  if (id === "motion") return <Motion />;
  if (id === "components") return <Components />;
  if (id === "content") return <Content />;
  return null;
}

export default function DesignSystemPage() {
  return (
    <Container className="max-w-2xl pt-8 pb-20">
      <header>
        <h1 className="text-4xl font-bold tracking-tighter text-balance sm:text-5xl">
          Design system
        </h1>
      </header>

      <div className="divide-border mt-16 divide-y">
        <section id="about" className="scroll-mt-24 py-8">
          <h2 className={groupHeadingClass}>About</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-pretty">
            <p>
              This is the small design system behind my site, robcrock.com. It
              covers the foundations (tokens and styles), the components, and
              the patterns I use. They are rendered from the live code, and
              tests fail if this page drifts from the CSS or the components.
            </p>
            <p>
              Nielsen Norman Group notes that a design system can cost a
              portfolio more than it saves. I still keep one. It keeps the site
              consistent, and it shows how I would run a system at scale.
            </p>
            <p>
              The reference for how this page is organized is Nielsen Norman
              Group&apos;s{" "}
              <a
                href="https://www.nngroup.com/articles/design-systems-101/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Design Systems 101
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .{" "}
              <a
                href="https://blog.maximeheckel.com/design/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Maxime Heckel&apos;s design page
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              is the other credit.
            </p>
          </div>
        </section>

        {sections.map((section, index) => {
          const body = sectionBody(section.id);
          const previous = sections[index - 1];
          const showGroup =
            previous === undefined || previous.group !== section.group;
          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-24 py-8"
            >
              {showGroup ? (
                <h2 className={cn(groupHeadingClass, "mb-8")}>
                  {section.group}
                </h2>
              ) : null}
              <h3 className={sectionHeadingClass}>{section.title}</h3>
              {body ? <div className="mt-6">{body}</div> : null}
            </section>
          );
        })}
      </div>
    </Container>
  );
}
