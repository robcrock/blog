import { Card } from "@/design-system/components/card";
import { PROJECTS } from "@/shared/lib/constants";
import Image from "next/image";
import Link from "next/link";

import { kitchenCopy } from "./kitchen-content";
import { CellLabel } from "./kitchen-measure";

const holes = [
  "No heading, text, or link primitive. Home craft uses raw h2, p, and next/link.",
  "No craft card component. Craft tiles compose Card, next/image, and raw markup.",
  "No tag component. Project tags are raw li with muted fill.",
  "Posts index rows are next/link with border classes, not Card.",
  "ProjectCard is a feature wrapper around Card. It uses aspect-video, not AspectRatio.",
  "fade-in-up is a token. No product file applies animate-fade-in-up.",
] as const;

export function KitchenTogether() {
  const project = PROJECTS[0];

  return (
    <div className="flex flex-col gap-8">
      <section>
        <div className="mb-2 flex items-center gap-4">
          <h2 className="text-lead whitespace-nowrap">CRAFT</h2>
          <div className="bg-border h-px flex-1" />
          <Link
            href="/craft"
            className="text-ui text-muted-foreground hover:text-link font-medium transition-colors duration-200"
          >
            {kitchenCopy.seeAll}
          </Link>
        </div>
        <p className="text-ui text-muted-foreground mb-8">
          {kitchenCopy.craftLead}
        </p>
        <div className="grid gap-8 sm:grid-cols-2">
          <Link
            href="/craft/interactive-dot-grid"
            className="focus-visible:outline-hidden"
          >
            <Card interaction="hover" className="w-full">
              <div className="p-4">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-body font-bold">
                    {kitchenCopy.crafts.interactiveDotGrid.title}
                  </h3>
                  <time className="text-ui text-muted-foreground">
                    {kitchenCopy.crafts.interactiveDotGrid.date}
                  </time>
                </div>
                <p className="text-ui text-muted-foreground">
                  {kitchenCopy.crafts.interactiveDotGrid.description}
                </p>
              </div>
            </Card>
          </Link>
          <Link
            href="/craft/proximity-reveal"
            className="focus-visible:outline-hidden"
          >
            <Card interaction="hover" className="w-full">
              <div className="p-4">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-body font-bold">
                    {kitchenCopy.crafts.proximityReveal.title}
                  </h3>
                  <time className="text-ui text-muted-foreground">
                    {kitchenCopy.crafts.proximityReveal.date}
                  </time>
                </div>
                <p className="text-ui text-muted-foreground">
                  {kitchenCopy.crafts.proximityReveal.description}
                </p>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      {project ? (
        <section>
          <div className="mb-2 flex items-center gap-4">
            <h2 className="text-lead whitespace-nowrap">WORK</h2>
            <div className="bg-border h-px flex-1" />
            <Link
              href="/projects"
              className="text-ui text-muted-foreground hover:text-link font-medium transition-colors duration-200"
            >
              {kitchenCopy.seeAll}
            </Link>
          </div>
          <Link
            href={`/projects/${project.slug}`}
            className="focus-visible:outline-hidden"
          >
            <Card interaction="hoverShadow" className="w-full">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <div className="space-y-2 p-4">
                <h3 className="text-body text-foreground font-bold">
                  {project.title}
                </h3>
                <p className="text-ui text-muted-foreground">
                  {project.description}
                </p>
                <ul aria-label="Technologies" className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="bg-muted text-label text-muted-foreground rounded-full px-2 py-1 font-medium"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </Link>
        </section>
      ) : null}

      <div className="border-border border p-4">
        <CellLabel>holes</CellLabel>
        <ul className="mt-4 flex flex-col gap-2">
          {holes.map((hole) => (
            <li key={hole} className="text-ui text-muted-foreground">
              {hole}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
