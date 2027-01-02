"use client";

import { Divider } from "@/design-system/components/divider";
import { ProjectCard } from "@/features/projects/project-card";
import { NAVIGATION_ITEMS, PROJECTS } from "@/shared/lib/constants";
import { ArrowRight } from "lucide-react";
import { Link } from "next-view-transitions";

const DISPLAY_COUNT = 6;

export default function ProjectsSection() {
  if (PROJECTS.length === 0) {
    return null;
  }

  const displayedProjects = PROJECTS.slice(0, DISPLAY_COUNT);
  const projectsNavItem = NAVIGATION_ITEMS.find(
    (item) => item.id === "projects"
  )!;

  return (
    <section id={projectsNavItem.id} className="scroll-mt-20 mb-16">
      {/* Section Header */}
      <div className="flex gap-4 items-center mb-2">
        <h2 className="text-lead whitespace-nowrap">
          {projectsNavItem.label}
        </h2>
        <Divider className="flex-1" />
        {projectsNavItem.page && (
          <Link
            href={projectsNavItem.page}
            className="flex items-center gap-1 whitespace-nowrap text-ui font-medium text-muted-foreground transition-colors hover:text-link"
          >
            See all
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        )}
      </div>

      {/* Section Description */}
      <p className="text-ui mb-8 text-muted-foreground">
        Pixel perfect execution of Frontend Mentor challenges.
      </p>

      {/* Projects Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {displayedProjects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            id={`project-${index}`}
            project={project}
            headingLevel="h3"
          />
        ))}
      </div>
    </section>
  );
}
