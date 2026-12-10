import type { ComponentType, ReactNode } from "react";

import { ButtonSpecimen } from "./button-specimen";
import { CardSpecimen } from "./card-specimen";
import {
  designSystemPage,
  type DesignSystemPath,
  type DesignSystemSectionId,
} from "./catalog";
import { ColorPalette } from "./color-palette";
import { Content } from "./content";
import { LogoSpecimen } from "./logo-specimen";
import { Motion } from "./motion";
import { RadiusAndShadow } from "./radius-and-shadow";
import { SpacingAndLayout } from "./spacing-and-layout";
import { Typography } from "./typography";

const specimens = {
  logo: LogoSpecimen,
  colors: ColorPalette,
  typography: Typography,
  "spacing-and-layout": SpacingAndLayout,
  "radius-and-shadow": RadiusAndShadow,
  motion: Motion,
  button: ButtonSpecimen,
  card: CardSpecimen,
  content: Content,
} as const satisfies Record<DesignSystemSectionId, ComponentType>;

const sectionHeadingClass = "text-xl font-medium tracking-tight";

export function DesignSystemDocument({
  path,
  children,
}: {
  path: DesignSystemPath;
  children?: ReactNode;
}) {
  const page = designSystemPage(path);

  return (
    <>
      <header>
        <h1 className="text-4xl font-bold tracking-tighter text-balance sm:text-5xl">
          {page.heading}
        </h1>
      </header>
      {children}
      {page.sections.length > 0 ? (
        <div className="divide-border mt-16 divide-y">
          {page.sections.map((section) => {
            const Specimen = specimens[section.id];
            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 py-8"
              >
                <h2 className={sectionHeadingClass}>{section.title}</h2>
                <div className="mt-6">
                  <Specimen />
                </div>
              </section>
            );
          })}
        </div>
      ) : null}
    </>
  );
}
