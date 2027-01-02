import { Container } from "@/design-system/components/container";
import { ProjectCard } from "@/features/projects/project-card";
import { PROJECTS } from "@/shared/lib/constants";
import { pageAlternates } from "@/shared/lib/page-alternates";
import { Link } from "next-view-transitions";

export const metadata = {
  title: "Work",
  description:
    "Pixel-perfect solutions to Frontend Mentor challenges, built with care.",
  alternates: pageAlternates("/projects"),
};

export default function ProjectsPage() {
  if (PROJECTS.length === 0) {
    return null;
  }

  return (
    <div className="pt-8 pb-16">
      <Container>
        {/* Page Header */}
        <header className="mb-8">
          <Link
            href="/#projects"
            className="text-ui text-muted-foreground hover:text-link mb-4 inline-flex items-center gap-2 font-medium transition-colors"
          >
            ← Back to home
          </Link>
          <h1 className="text-title mb-4 font-bold">Work</h1>
          <p className="text-lead text-muted-foreground max-w-2xl">
            Pixel-perfect solutions to Frontend Mentor challenges, built with
            care and attention to detail.
          </p>
        </header>

        {/* Projects Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              headingLevel="h2"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
