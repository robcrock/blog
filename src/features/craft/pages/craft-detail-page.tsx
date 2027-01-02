import { Container } from "@/design-system/components/container";
import { Divider } from "@/design-system/components/divider";
import type { Craft } from "@/features/content";
import { MDXContent } from "@/features/posts/mdx-content";
import { format } from "date-fns";
import Link from "next/link";

interface CraftDetailPageProps {
  craft: Craft;
  prevCraft: Craft | null;
  nextCraft: Craft | null;
}

export function CraftDetailPage({
  craft,
  prevCraft,
  nextCraft,
}: CraftDetailPageProps) {
  return (
    <div className="pt-8 pb-16">
      <Container>
        <div className="space-y-4">
          {/* Back Navigation */}
          <Link
            href="/craft"
            className="text-ui text-muted-foreground hover:text-link inline-flex items-center gap-2 font-medium transition-colors"
          >
            ← All craft
          </Link>

          <article className="mx-auto grid w-full max-w-215 grid-cols-[1fr_min(700px,100%)_1fr]">
            {/* Craft Header */}
            <header className="col-span-3 mb-8 md:col-span-1 md:col-start-2">
              <div className="text-ui text-muted-foreground mb-4 flex flex-wrap items-center gap-4 font-medium">
                <time dateTime={craft.date}>
                  {format(new Date(craft.date), "MMMM d, yyyy")}
                </time>
                <span>•</span>
                <span>{craft.readingTime} min read</span>
                {craft.tags && craft.tags.length > 0 && (
                  <>
                    <span>•</span>
                    <div className="flex flex-wrap gap-2">
                      {craft.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-label bg-muted text-foreground rounded px-2 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <h1 className="text-title font-bold">{craft.title}</h1>
              <p className="text-lead text-muted-foreground mt-4">
                {craft.description}
              </p>
            </header>

            {/* Craft Content - MDX with embedded interactive components */}
            <MDXContent source={craft.body.raw} />

            {/* Craft Footer - Prev/Next Navigation */}
            <footer className="col-span-3 mt-16 md:col-span-1 md:col-start-2">
              <Divider />
              <nav className="flex items-start justify-between gap-4 pt-8">
                {/* Previous */}
                <div className="flex-1">
                  {prevCraft ? (
                    <Link
                      href={prevCraft.url}
                      className="group hover:bg-muted/50 -m-4 block rounded-lg p-4 transition-colors"
                    >
                      <span className="text-ui text-muted-foreground">
                        ← Previous
                      </span>
                      <span className="group-hover:text-link mt-1 block font-medium transition-colors">
                        {prevCraft.title}
                      </span>
                    </Link>
                  ) : (
                    <div />
                  )}
                </div>

                {/* Next */}
                <div className="flex-1 text-right">
                  {nextCraft ? (
                    <Link
                      href={nextCraft.url}
                      className="group hover:bg-muted/50 -m-4 block rounded-lg p-4 transition-colors"
                    >
                      <span className="text-ui text-muted-foreground">
                        Next →
                      </span>
                      <span className="group-hover:text-link mt-1 block font-medium transition-colors">
                        {nextCraft.title}
                      </span>
                    </Link>
                  ) : (
                    <div />
                  )}
                </div>
              </nav>
            </footer>
          </article>
        </div>
      </Container>
    </div>
  );
}
