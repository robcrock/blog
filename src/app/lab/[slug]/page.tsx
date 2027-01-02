import { notFound } from "next/navigation";
import { Link } from "next-view-transitions";

import { ArrowUpRight } from "lucide-react";

import { Divider } from "@/design-system/components/divider";
import { CHAPTERS, EXHIBITS } from "@/features/lab";
import { ExhibitCode } from "@/features/lab/exhibit-code";
import { highlightedSourcesFor } from "@/features/lab/exhibit-sources";
import { SandboxFrame } from "@/features/lab/sandbox-frame";
import Container from "@/shared/layout/container";
import { pageAlternates } from "@/shared/lib/page-alternates";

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
    <Container className="pt-8 pb-16">
      <header className="mb-8">
        <Link
          href="/lab"
          className="mb-4 inline-flex items-center gap-2 text-ui font-medium text-muted-foreground transition-colors hover:text-link"
        >
          ← Back to the lab
        </Link>

        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <h1 className="text-heading flex items-baseline gap-2 font-bold text-balance">
            <span className="font-mono text-ui font-normal text-muted-foreground tabular-nums">
              {exhibit.number}
            </span>
            {exhibit.title}
          </h1>
          <p className="font-mono text-label uppercase text-muted-foreground">
            {chapter ? `${chapter.numeral} · ${chapter.title}` : null}
          </p>
        </div>

        <p className="text-lead mt-4 max-w-2xl text-pretty text-muted-foreground">
          {exhibit.description}
        </p>
      </header>

      {/* Live canvas */}
      <div className="overflow-hidden rounded-sm border border-border bg-card">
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
              <span className="font-mono text-label uppercase text-muted-foreground">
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
            <span className="font-mono text-label text-muted-foreground tabular-nums">
              {files.length} {files.length === 1 ? "file" : "files"}
            </span>
          </div>
          <ExhibitCode files={files} />
        </section>
      )}

      {exhibit.essayHref && (
        <p className="text-ui mt-8 text-muted-foreground">
          This study grew into a long-form write-up —{" "}
          <Link
            href={exhibit.essayHref}
            className="inline-flex items-center gap-1 font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-link hover:decoration-link"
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
            className="group min-w-0 text-left transition-colors hover:text-link"
          >
            <span className="font-mono text-label uppercase text-muted-foreground">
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
            className="group min-w-0 text-right transition-colors hover:text-link"
          >
            <span className="font-mono text-label uppercase text-muted-foreground">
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
  );
}
