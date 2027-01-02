import { Container } from "@/design-system/components/container";
import { Divider } from "@/design-system/components/divider";
import { CHAPTERS, EXHIBITS } from "@/features/lab";
import { ExhibitCode } from "@/features/lab/exhibit-code";
import { highlightedSourcesFor } from "@/features/lab/exhibit-sources";
import { SandboxFrame } from "@/features/lab/sandbox-frame";
import { pageAlternates } from "@/shared/lib/page-alternates";
import { ArrowUpRight } from "lucide-react";
import { Link } from "next-view-transitions";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EXHIBITS.map((exhibit) => ({ slug: exhibit.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const exhibit = EXHIBITS.find((e) => e.slug === slug);
  if (!exhibit) return {};

  return {
    title: `${exhibit.title} | Lab`,
    description: exhibit.description,
    alternates: pageAlternates(`/lab/${slug}`),
  };
}

export default async function ExhibitPage({ params }: PageProps) {
  const { slug } = await params;
  const index = EXHIBITS.findIndex((e) => e.slug === slug);
  if (index === -1) notFound();

  const exhibit = EXHIBITS[index];
  const chapter = CHAPTERS.find((c) => c.id === exhibit.chapter);
  const prev = EXHIBITS[index - 1];
  const next = EXHIBITS[index + 1];

  const files = await highlightedSourcesFor(exhibit);
  const { Component, src } = exhibit;

  return (
    <div className="pt-8 pb-16">
      <Container>
        <header className="mb-8">
          <Link
            href="/lab"
            className="text-ui text-muted-foreground hover:text-link mb-4 inline-flex items-center gap-2 font-medium transition-colors"
          >
            ← Back to the lab
          </Link>

          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h1 className="text-heading flex items-baseline gap-2 font-bold text-balance">
              <span className="text-ui text-muted-foreground font-mono font-normal tabular-nums">
                {exhibit.number}
              </span>
              {exhibit.title}
            </h1>
            <p className="text-label text-muted-foreground font-mono uppercase">
              {chapter ? `${chapter.numeral} · ${chapter.title}` : null}
            </p>
          </div>

          <p className="text-lead text-muted-foreground mt-4 max-w-2xl text-pretty">
            {exhibit.description}
          </p>
        </header>

        {/* Live canvas */}
        <div className="border-border bg-card overflow-hidden rounded-sm border">
          <div
            className="relative h-105 overflow-hidden sm:h-120"
            style={{ viewTransitionName: `lab-canvas-${exhibit.slug}` }}
          >
            {Component ? (
              <Component />
            ) : src ? (
              <SandboxFrame src={src} title={exhibit.title} />
            ) : null}
          </div>
          {exhibit.hint && (
            <>
              <Divider />
              <div className="flex justify-end px-4 py-2">
                <span className="text-label text-muted-foreground font-mono uppercase">
                  {exhibit.hint}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Source code */}
        {files.length > 0 && (
          <section aria-label="Source code" className="mt-16">
            <div className="mb-4 flex items-baseline gap-4">
              <h2 className="text-lead font-medium">Source</h2>
              <Divider className="flex-1 self-center" />
              <span className="text-label text-muted-foreground font-mono tabular-nums">
                {files.length} {files.length === 1 ? "file" : "files"}
              </span>
            </div>
            <ExhibitCode files={files} />
          </section>
        )}

        {exhibit.essayHref && (
          <p className="text-ui text-muted-foreground mt-8">
            This study grew into a long-form write-up —{" "}
            <Link
              href={exhibit.essayHref}
              className="text-foreground decoration-border hover:text-link hover:decoration-link inline-flex items-center gap-1 font-medium underline underline-offset-4 transition-colors"
            >
              read the essay
              <ArrowUpRight aria-hidden className="size-3.5" />
            </Link>
            .
          </p>
        )}

        {/* Prev / next specimen */}
        <nav aria-label="Specimen navigation" className="mt-16">
          <Divider />
          <div className="flex items-stretch justify-between gap-4 pt-4">
            {prev ? (
              <Link
                href={`/lab/${prev.slug}`}
                className="group hover:text-link min-w-0 text-left transition-colors"
              >
                <span className="text-label text-muted-foreground font-mono uppercase">
                  ← {prev.number}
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
                href={`/lab/${next.slug}`}
                className="group hover:text-link min-w-0 text-right transition-colors"
              >
                <span className="text-label text-muted-foreground font-mono uppercase">
                  {next.number} →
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
