import { AspectRatio } from "@/design-system/components/aspect-ratio";
import { Button } from "@/design-system/components/button";
import { Card } from "@/design-system/components/card";
import { Divider } from "@/design-system/components/divider";
import { renderSocialIcon } from "@/design-system/social-icons";
import Link from "next/link";

import { kitchenCopy } from "./kitchen-content";
import { CellLabel } from "./kitchen-measure";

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
          <Button type="button">{kitchenCopy.button}</Button>
          <Button type="button" variant="outline">
            {kitchenCopy.button}
          </Button>
          <Button type="button" variant="secondary">
            {kitchenCopy.button}
          </Button>
          <Button type="button" variant="ghost">
            {kitchenCopy.button}
          </Button>
          <Button type="button" variant="link">
            {kitchenCopy.button}
          </Button>
        </div>
      </GridCell>

      <GridCell name="Button sizes">
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" size="sm">
            {kitchenCopy.button}
          </Button>
          <Button type="button">{kitchenCopy.button}</Button>
          <Button type="button" size="lg">
            {kitchenCopy.button}
          </Button>
        </div>
      </GridCell>

      <GridCell name="Button label">
        <div className="flex flex-wrap gap-2">
          <Button type="button">{kitchenCopy.button}</Button>
          <Button type="button" variant="outline">
            {kitchenCopy.outline}
          </Button>
        </div>
      </GridCell>

      <GridCell name="Button disabled">
        <div className="flex flex-wrap gap-2">
          <Button type="button">{kitchenCopy.button}</Button>
          <Button type="button" disabled>
            {kitchenCopy.button}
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
            <p className="text-body font-bold">{kitchenCopy.cardTitle}</p>
            <p className="text-ui text-muted-foreground mt-2">
              {kitchenCopy.supportingText}
            </p>
          </div>
        </Card>
      </GridCell>

      <GridCell name="Card interactive">
        <Link href="#components-grid" className="focus-visible:outline-hidden">
          <Card interaction="interactive" className="w-full">
            <div className="p-4">
              <p className="text-body font-bold">{kitchenCopy.cardTitle}</p>
              <p className="text-ui text-muted-foreground mt-2">
                {kitchenCopy.supportingText}
              </p>
            </div>
          </Card>
        </Link>
      </GridCell>

      <GridCell name="AspectRatio">
        <AspectRatio ratio={16 / 9}>
          <div className="bg-muted text-muted-foreground text-ui flex h-full items-center justify-center">
            {kitchenCopy.frame}
          </div>
        </AspectRatio>
      </GridCell>

      <GridCell name="Divider">
        <div className="flex flex-col gap-4">
          <p className="text-ui text-muted-foreground">
            {kitchenCopy.supportingText}
          </p>
          <Divider />
          <p className="text-ui text-muted-foreground">
            {kitchenCopy.supportingText}
          </p>
        </div>
      </GridCell>
    </div>
  );
}
