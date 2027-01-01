import { AspectRatio } from "@/design-system/components/aspect-ratio";
import { Button } from "@/design-system/components/button";
import { Card } from "@/design-system/components/card";
import { PROJECTS } from "@/shared/lib/constants";
import { renderSocialIcon } from "@/shared/lib/social-icons";
import Image from "next/image";
import Link from "next/link";

import { kitchenCopy } from "./kitchen-content";
import { CellLabel } from "./kitchen-measure";

const project = PROJECTS[0];

function GridCell({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-border border-b p-4">
      <div className="flex justify-end">
        <CellLabel>{name}</CellLabel>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function KitchenComponents() {
  return (
    <div className="border-border grid border lg:grid-cols-2">
      <GridCell name="Button variants">
        <div className="flex flex-wrap gap-2">
          <Button type="button">{kitchenCopy.seeAll}</Button>
          <Button type="button" variant="outline">
            {kitchenCopy.seeAll}
          </Button>
          <Button type="button" variant="secondary">
            {kitchenCopy.seeAll}
          </Button>
          <Button type="button" variant="ghost">
            {kitchenCopy.seeAll}
          </Button>
          <Button type="button" variant="link">
            {kitchenCopy.seeAll}
          </Button>
        </div>
      </GridCell>

      <GridCell name="Button sizes">
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" size="sm">
            {kitchenCopy.seeAll}
          </Button>
          <Button type="button">{kitchenCopy.seeAll}</Button>
          <Button type="button" size="lg">
            {kitchenCopy.seeAll}
          </Button>
        </div>
      </GridCell>

      <GridCell name="Button label">
        <div className="flex flex-wrap gap-2">
          <Button type="button">{kitchenCopy.seeAll}</Button>
          <Button type="button" variant="outline">
            {kitchenCopy.toggleTheme}
          </Button>
        </div>
      </GridCell>

      <GridCell name="Button disabled">
        <div className="flex flex-wrap gap-2">
          <Button type="button">{kitchenCopy.seeAll}</Button>
          <Button type="button" disabled>
            {kitchenCopy.seeAll}
          </Button>
        </div>
      </GridCell>

      <GridCell name="Button icon links">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="GitHub"
            render={<Link href="https://github.com/robcrock" />}
          >
            {renderSocialIcon({ iconName: "GitHub", size: 20 })}
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label="LinkedIn"
            render={<Link href="https://www.linkedin.com/in/robertcrocker/" />}
          >
            {renderSocialIcon({ iconName: "LinkedIn", size: 24 })}
          </Button>
        </div>
      </GridCell>

      <GridCell name="Card none">
        <Card interaction="none" className="w-full">
          <div className="p-4">
            <p className="text-body font-bold">
              {kitchenCopy.hidingScrollbars.title}
            </p>
            <p className="text-ui text-muted-foreground mt-2">
              {kitchenCopy.hidingScrollbars.description}
            </p>
          </div>
        </Card>
      </GridCell>

      <GridCell name="Card hover">
        <Link
          href="/craft/interactive-dot-grid"
          className="focus-visible:outline-hidden"
        >
          <Card interaction="hover" className="w-full">
            <div className="p-4">
              <p className="text-body font-bold">
                {kitchenCopy.crafts.interactiveDotGrid.title}
              </p>
              <p className="text-ui text-muted-foreground mt-2">
                {kitchenCopy.crafts.interactiveDotGrid.description}
              </p>
            </div>
          </Card>
        </Link>
      </GridCell>

      <GridCell name="Card hoverShadow">
        {project ? (
          <Link
            href={`/projects/${project.slug}`}
            className="focus-visible:outline-hidden"
          >
            <Card interaction="hoverShadow" className="w-full">
              <div className="p-4">
                <p className="text-body font-bold">{project.title}</p>
                <p className="text-ui text-muted-foreground mt-2">
                  {project.description}
                </p>
              </div>
            </Card>
          </Link>
        ) : null}
      </GridCell>

      <GridCell name="AspectRatio">
        <AspectRatio ratio={16 / 9}>
          <Image
            width={800}
            height={450}
            src={kitchenCopy.hidingScrollbars.image}
            alt={kitchenCopy.hidingScrollbars.imageAlt}
            className="object-cover"
          />
        </AspectRatio>
      </GridCell>
    </div>
  );
}
