import { Container } from "@/design-system/components/container";
import { Divider } from "@/design-system/components/divider";
import {
  CHAPTERS,
  EXHIBITS,
  exhibitsByChapter,
  LabGallery,
} from "@/features/lab";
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
    <div className="pt-8 pb-16">
      <Container>
        <header className="mb-8">
          <Link
            href="/#lab"
            className="text-ui text-muted-foreground hover:text-link mb-4 inline-flex items-center gap-2 font-medium transition-colors"
          >
            ← Back to home
          </Link>

          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h1 className="text-title font-bold text-balance">Lab</h1>
            <p className="text-label text-muted-foreground font-mono uppercase tabular-nums">
              {EXHIBITS.length} specimens · all live
            </p>
          </div>

          <p className="text-lead text-muted-foreground mt-4 max-w-2xl text-pretty">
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
                  <span className="text-label text-muted-foreground font-mono">
                    {chapter.numeral}
                  </span>
                  <h2 className="text-lead font-medium">{chapter.title}</h2>
                  <Divider className="flex-1 self-center" />
                  <span className="text-label text-muted-foreground font-mono tabular-nums">
                    {exhibits[0].number}–{exhibits[exhibits.length - 1].number}
                  </span>
                </div>
                <p className="text-ui text-muted-foreground mb-8 max-w-2xl text-pretty">
                  {chapter.intro}
                </p>

                <LabGallery exhibits={exhibits} />
              </section>
            );
          })}
        </div>

        <p className="text-ui text-muted-foreground mt-16">
          Several of these grew into long-form write-ups —{" "}
          <Link
            href="/craft"
            className="text-foreground decoration-border hover:text-link hover:decoration-link font-medium underline underline-offset-4 transition-colors"
          >
            read the essays in Craft
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}
