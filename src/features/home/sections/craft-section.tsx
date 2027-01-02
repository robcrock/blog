import { Card } from "@/design-system/components/card";
import { Divider } from "@/design-system/components/divider";
import { getAllCrafts } from "@/features/content";
import { compareDesc, format } from "date-fns";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const DISPLAY_COUNT = 6;

export default function CraftSection() {
  const crafts = getAllCrafts()
    .filter((craft) => craft.published)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)))
    .slice(0, DISPLAY_COUNT);

  if (crafts.length === 0) {
    return null;
  }

  return (
    <section id="craft" className="mb-16 scroll-mt-20">
      {/* Section Header */}
      <div className="flex gap-4 items-center mb-2">
        <h2 className="text-lead whitespace-nowrap">CRAFT</h2>
        <Divider className="flex-1" />
        <Link
          href="/craft"
          className="flex items-center gap-1 text-ui font-medium text-muted-foreground transition-colors hover:text-link"
        >
          See all
          <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* Section Description */}
      <p className="text-ui mb-8 text-muted-foreground">
        Essays on how something was built and why.
      </p>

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
                    {/* Blur placeholder — shows instantly while video loads */}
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
                    {/* Actual video with dual-format sources */}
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
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-body font-bold transition-colors group-hover:text-link">
                    {craft.title}
                  </h3>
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
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
