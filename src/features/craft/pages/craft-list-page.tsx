import { Card } from "@/design-system/components/card";
import { Container } from "@/design-system/components/container";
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
    <div className="pt-8 pb-16">
      <Container>
        {/* Page Header */}
        <header className="mb-8">
          <Link
            href="/#craft"
            className="text-ui text-muted-foreground hover:text-link mb-4 inline-flex items-center gap-2 font-medium transition-colors"
          >
            ← Back to home
          </Link>
          <h1 className="text-title mb-4 font-bold">Craft</h1>
          <p className="text-lead text-muted-foreground max-w-2xl">
            Interactive experiments exploring the invisible details that make
            interfaces feel right. Each piece includes a live demo and a
            deep-dive into the how and why.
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
                <div className="bg-muted relative aspect-video w-full overflow-hidden">
                  {craft.video ? (
                    <>
                      {craft.poster && (
                        // Poster is a base64 blur placeholder. next/image rejects data URLs.
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={craft.poster}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full scale-110 object-cover blur-lg"
                        />
                      )}
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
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
                      <span className="text-title text-muted-foreground/20 font-bold">
                        {craft.title.charAt(0)}
                      </span>
                    </div>
                  )}

                  {/* Hover indicator */}
                  <div className="bg-primary text-primary-foreground shadow-subtle absolute top-4 right-4 rounded-full p-2 opacity-0 backdrop-blur-xs transition-opacity duration-(--duration-hover) ease-(--ease-hover) group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h2 className="text-lead group-hover:text-link font-bold transition-colors">
                      {craft.title}
                    </h2>
                    <time
                      dateTime={craft.date}
                      className="text-ui text-muted-foreground"
                    >
                      {format(new Date(craft.date), "MMM yyyy")}
                    </time>
                  </div>

                  <p className="text-ui text-muted-foreground line-clamp-2">
                    {craft.description}
                  </p>

                  {/* Tags */}
                  {craft.tags && craft.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {craft.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="bg-muted text-label text-foreground rounded px-2 py-1"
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
          <div className="text-muted-foreground py-16 text-center">
            <p>Craft pieces coming soon. Check back shortly.</p>
          </div>
        )}
      </Container>
    </div>
  );
}
