import type { ComponentType, ReactNode } from "react";

import { Content } from "@/features/design-system/content";

import { AspectRatioSpecimen } from "./aspect-ratio-specimen";
import { ButtonSpecimen } from "./button-specimen";
import { CardSpecimen } from "./card-specimen";
import { DividerSpecimen } from "./divider-specimen";
import {
  designSystemPage,
  type DesignSystemPath,
  type DesignSystemSectionId,
} from "./catalog";
import { ColorPalette } from "./color-palette";
import { KitchenColor } from "./kitchen-color";
import { KitchenComponents } from "./kitchen-components";
import { KitchenIcons } from "./kitchen-icons";
import { KitchenMotion } from "./kitchen-motion";
import { KitchenShape } from "./kitchen-shape";
import { KitchenType } from "./kitchen-type";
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
  "aspect-ratio": AspectRatioSpecimen,
  divider: DividerSpecimen,
  content: Content,
  color: KitchenColor,
  type: KitchenType,
  shape: KitchenShape,
  "motion-pairs": KitchenMotion,
  icons: KitchenIcons,
  "components-grid": KitchenComponents,
} as const satisfies Record<
  DesignSystemSectionId,
  ComponentType | (() => Promise<ReactNode>)
>;

const sectionHeadingClass = "text-subheading font-medium";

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
        <h1 className="text-title font-bold text-balance">{page.heading}</h1>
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
                <div className="mt-4">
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
