import { Container } from "@/design-system/components/container";
import { Divider } from "@/design-system/components/divider";
import { SandboxFrame } from "@/features/lab/sandbox-frame";
import { PROJECTS } from "@/shared/lib/constants";
import { pageAlternates } from "@/shared/lib/page-alternates";
import { ArrowUpRight, Github } from "lucide-react";
import { Link } from "next-view-transitions";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} | Work`,
    description: project.description,
    alternates: pageAlternates(`/projects/${slug}`),
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prev = PROJECTS[index - 1];
  const next = PROJECTS[index + 1];

  return (
    <div className="pt-8 pb-16">
      <Container>
        <header className="mb-8">
          <Link
            href="/#projects"
            className="text-ui text-muted-foreground hover:text-link mb-4 inline-flex items-center gap-2 font-medium transition-colors"
          >
            ← Back to work
          </Link>

          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h1 className="text-heading font-bold text-balance">
              {project.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border-border text-label text-muted-foreground rounded-full border px-2 py-1 font-mono uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <p className="text-lead text-muted-foreground mt-4 max-w-2xl text-pretty">
            {project.description}
          </p>
        </header>

        {/* Live embed of the deployed site */}
        <div className="border-border bg-card overflow-hidden rounded-sm border">
          <div
            className="relative h-120 overflow-hidden sm:h-155"
            style={{ viewTransitionName: `projects-canvas-${project.slug}` }}
          >
            <SandboxFrame
              src={project.liveUrl}
              title={project.title}
              scale={0.55}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
            />
          </div>
          <Divider />
          <div className="flex items-center justify-between gap-4 px-4 py-2">
            <span className="text-label text-muted-foreground font-mono uppercase">
              Live preview
            </span>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ui text-foreground hover:text-link inline-flex items-center gap-1 font-medium transition-colors"
            >
              Open full site
              <ArrowUpRight aria-hidden className="size-3.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        {project.repoUrl && (
          <p className="text-ui text-muted-foreground mt-4">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground decoration-border hover:text-link hover:decoration-link inline-flex items-center gap-2 font-medium underline underline-offset-4 transition-colors"
            >
              <Github aria-hidden className="size-3.5" />
              View source on GitHub
            </a>
          </p>
        )}

        {/* Prev / next project */}
        <nav aria-label="Project navigation" className="mt-16">
          <Divider />
          <div className="flex items-stretch justify-between gap-4 pt-4">
            {prev ? (
              <Link
                href={`/projects/${prev.slug}`}
                className="group hover:text-link min-w-0 text-left transition-colors"
              >
                <span className="text-label text-muted-foreground font-mono uppercase">
                  ← Previous
                </span>
                <span className="text-ui mt-1 block truncate font-medium">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="group hover:text-link min-w-0 text-right transition-colors"
              >
                <span className="text-label text-muted-foreground font-mono uppercase">
                  Next →
                </span>
                <span className="text-ui mt-1 block truncate font-medium">
                  {next.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </div>
        </nav>
      </Container>
    </div>
  );
}
