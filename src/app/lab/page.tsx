import { Divider } from "@/design-system/components/divider";
import {
  CHAPTERS,
  EXHIBITS,
  LabGallery,
  exhibitsByChapter,
} from "@/features/lab";
import Container from "@/shared/layout/container";
import { pageAlternates } from "@/shared/lib/page-alternates";
import Link from "next/link";

export const metadata = {
  title: "Lab",
  description:
    "A gallery of live animation and interaction studies — SVG drawing, particle systems, cursor physics, and motion details you can play with.",
  alternates: pageAlternates("/lab"),
};

export default function LabPage() {
  return (
    <Container className="pt-8 pb-16">
      <header className="mb-8">
        <Link
          href="/#lab"
          className="mb-4 inline-flex items-center gap-2 text-ui font-medium text-muted-foreground transition-colors hover:text-link"
        >
          ← Back to home
        </Link>

        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <h1 className="text-title font-bold text-balance">
            Lab
          </h1>
          <p className="font-mono text-label uppercase text-muted-foreground tabular-nums">
            {EXHIBITS.length} specimens · all live
          </p>
        </div>

        <p className="text-lead mt-4 max-w-2xl text-pretty text-muted-foreground">
          Animation and interaction studies built while figuring out how
          interfaces should feel — from cursor math to SVG drawing to particle
          systems. Nothing here is a screenshot. Go ahead and touch it.
        </p>
      </header>

      <div className="space-y-16">
        {CHAPTERS.map((chapter) => {
          const exhibits = exhibitsByChapter(chapter.id);
          if (exhibits.length === 0) return null;

          return (
            <section
              key={chapter.id}
              id={chapter.id}
              aria-label={chapter.title}
            >
              {/* Chapter header */}
              <div className="mb-2 flex items-baseline gap-4">
                <span className="font-mono text-label text-muted-foreground">
                  {chapter.numeral}
                </span>
                <h2 className="text-lead font-medium">{chapter.title}</h2>
                <Divider className="flex-1 self-center" />
                <span className="font-mono text-label text-muted-foreground tabular-nums">
                  {exhibits[0].number}–{exhibits[exhibits.length - 1].number}
                </span>
              </div>
              <p className="text-ui mb-8 max-w-2xl text-pretty text-muted-foreground">
                {chapter.intro}
              </p>

              <LabGallery exhibits={exhibits} />
            </section>
          );
        })}
      </div>

      <p className="text-ui mt-16 text-muted-foreground">
        Several of these grew into long-form write-ups —{" "}
        <Link
          href="/craft"
          className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-link hover:decoration-link"
        >
          read the essays in Craft
        </Link>
        .
      </p>
    </Container>
  );
}
