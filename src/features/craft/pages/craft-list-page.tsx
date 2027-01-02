import Container from "@/shared/layout/container";
import { Card } from "@/design-system/components/card";
import type { Craft } from "@/features/content";
import { format } from "date-fns";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CraftListPageProps {
  crafts: Craft[];
}

export function CraftListPage({ crafts }: CraftListPageProps) {
  return (
    <Container className="pt-8 pb-16">
      {/* Page Header */}
      <header className="mb-8">
        <Link
          href="/#craft"
          className="inline-flex gap-2 items-center mb-4 text-ui font-medium transition-colors text-muted-foreground hover:text-link"
        >
          ← Back to home
        </Link>
        <h1 className="text-title mb-4 font-bold">
          Craft
        </h1>
        <p className="text-lead max-w-2xl text-muted-foreground">
          Interactive experiments exploring the invisible details that make
          interfaces feel right. Each piece includes a live demo and a deep-dive
          into the how and why.
        </p>
      </header>

      {/* Craft Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {crafts.map((craft) => (
          <Link
            key={craft.slug}
            href={craft.url}
            className="group focus-visible:outline-hidden"
          >
            <Card interaction="interactive">
              {/* Preview Media */}
              <div className="overflow-hidden relative w-full aspect-video bg-muted">
                {craft.video ? (
                  <>
                    {craft.poster && (
                      // Poster is a base64 blur placeholder. next/image rejects data URLs.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={craft.poster}
                        alt=""
                        aria-hidden="true"
                        className="object-cover absolute inset-0 w-full h-full blur-lg scale-110"
                      />
                    )}
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="object-cover absolute inset-0 w-full h-full"
                    >
                      <source
                        src={craft.video.replace(".mp4", ".webm")}
                        type="video/webm"
                      />
                      <source src={craft.video} type="video/mp4" />
                    </video>
                  </>
                ) : craft.image ? (
                  <Image
                    src={craft.image}
                    alt={craft.title}
                    fill
                    className="object-cover transition-transform duration-(--duration-hover) ease-(--ease-out-quart) group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(hsl(var(--muted-foreground)/0.1)_1px,transparent_1px)] bg-size-[20px_20px]">
                    <span className="text-title font-bold text-muted-foreground/20">
                      {craft.title.charAt(0)}
                    </span>
                  </div>
                )}

                {/* Hover indicator */}
                <div className="absolute right-4 top-4 rounded-full bg-primary p-2 text-primary-foreground opacity-0 shadow-subtle backdrop-blur-xs transition-opacity duration-(--duration-hover) ease-(--ease-hover) group-hover:opacity-100">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-lead font-bold transition-colors group-hover:text-link">
                    {craft.title}
                  </h2>
                  <time
                    dateTime={craft.date}
                    className="text-ui text-muted-foreground"
                  >
                    {format(new Date(craft.date), "MMM yyyy")}
                  </time>
                </div>

                <p className="text-ui line-clamp-2 text-muted-foreground">
                  {craft.description}
                </p>

                {/* Tags */}
                {craft.tags && craft.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {craft.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-muted px-2 py-1 text-label text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {crafts.length === 0 && (
        <div className="py-16 text-center text-muted-foreground">
          <p>Craft pieces coming soon. Check back shortly.</p>
        </div>
      )}
    </Container>
  );
}
