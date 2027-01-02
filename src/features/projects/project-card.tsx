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
      interaction="interactive"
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
            className="object-cover transition-transform duration-(--duration-hover) ease-(--ease-out-quart) group-hover/project:scale-105"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={{
              viewTransitionName: `projects-canvas-${project.slug}`,
            }}
          />
          <span className="bg-primary text-primary-foreground absolute top-4 right-4 rounded-full p-2 opacity-0 shadow-subtle backdrop-blur-xs transition-opacity duration-(--duration-hover) ease-(--ease-hover) group-hover/project:opacity-100 group-focus-visible/project:opacity-100 motion-reduce:transition-none">
            <ArrowUpRight aria-hidden className="size-4" />
          </span>
        </div>

        <div className="space-y-2 p-4">
          <div className="space-y-2">
            <Heading className="text-body font-bold text-foreground">
              {project.title}
            </Heading>
            <p className="text-ui text-muted-foreground">
              {project.description}
            </p>
          </div>

          <ul aria-label="Technologies" className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-muted px-2 py-1 text-label font-medium text-muted-foreground"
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
