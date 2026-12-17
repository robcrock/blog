import { Card } from "@/design-system/components/card";
import type { Project } from "@/shared/lib/constants";
import { ArrowUpRight } from "lucide-react";
import { Link } from "next-view-transitions";
import Image from "next/image";

interface ProjectCardProps {
  project: Project;
  headingLevel: "h2" | "h3";
  id?: string;
}

export function ProjectCard({ project, headingLevel, id }: ProjectCardProps) {
  const Heading = headingLevel;

  return (
    <Card
      id={id}
      interaction="hoverShadow"
      className="group/card"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group/project block rounded focus-visible:outline-hidden"
      >
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            className="object-cover transition-transform duration-200 ease-(--ease-out-quart) group-hover/project:scale-105"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={{
              viewTransitionName: `projects-canvas-${project.slug}`,
            }}
          />
          <span className="bg-primary text-primary-foreground absolute top-3 right-3 rounded-full p-1.5 opacity-0 shadow-sm backdrop-blur-xs transition-opacity duration-200 ease-(--ease-out-quart) group-hover/project:opacity-100 group-focus-visible/project:opacity-100 motion-reduce:transition-none">
            <ArrowUpRight aria-hidden className="size-4" />
          </span>
        </div>

        <div className="space-y-3 p-4">
          <div className="space-y-1.5">
            <Heading className="text-base font-semibold tracking-tight text-foreground">
              {project.title}
            </Heading>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          </div>

          <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </Card>
  );
}
