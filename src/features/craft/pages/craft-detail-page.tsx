import { Divider } from "@/design-system/components/divider";
import Container from "@/shared/layout/container";
import { MDXContent } from "@/features/posts/mdx-content";
import type { Craft } from "@/features/content";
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
    <Container className="pt-8 pb-16 space-y-4">
      {/* Back Navigation */}
      <Link
        href="/craft"
        className="inline-flex gap-2 items-center text-ui font-medium transition-colors text-muted-foreground hover:text-link"
      >
        ← All craft
      </Link>

      <article className="grid grid-cols-[1fr_min(700px,100%)_1fr] w-full max-w-215 mx-auto">
        {/* Craft Header */}
        <header className="col-span-3 mb-8 md:col-start-2 md:col-span-1">
          <div className="flex flex-wrap gap-4 items-center mb-4 text-ui font-medium text-muted-foreground">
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
                      className="px-2 py-1 text-label rounded bg-muted text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
          <h1 className="text-title font-bold">
            {craft.title}
          </h1>
          <p className="text-lead mt-4 text-muted-foreground">
            {craft.description}
          </p>
        </header>

        {/* Craft Content - MDX with embedded interactive components */}
        <MDXContent source={craft.body.raw} />

        {/* Craft Footer - Prev/Next Navigation */}
        <footer className="col-span-3 mt-16 md:col-start-2 md:col-span-1">
          <Divider />
          <nav className="flex gap-4 justify-between items-start pt-8">
            {/* Previous */}
            <div className="flex-1">
              {prevCraft ? (
                <Link
                  href={prevCraft.url}
                  className="block p-4 -m-4 rounded-lg transition-colors group hover:bg-muted/50"
                >
                  <span className="text-ui text-muted-foreground">
                    ← Previous
                  </span>
                  <span className="block mt-1 font-medium transition-colors group-hover:text-link">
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
                  className="block p-4 -m-4 rounded-lg transition-colors group hover:bg-muted/50"
                >
                  <span className="text-ui text-muted-foreground">Next →</span>
                  <span className="block mt-1 font-medium transition-colors group-hover:text-link">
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
    </Container>
  );
}
