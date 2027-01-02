import { Divider } from "@/design-system/components/divider";
import { EXHIBITS, ExhibitTile } from "@/features/lab";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const FEATURED_SLUGS = ["proximity-reveal", "rocket-ship", "falling-emojis"];

export default function LabSection() {
  const featured = EXHIBITS.filter((exhibit) =>
    FEATURED_SLUGS.includes(exhibit.slug)
  );

  return (
    <section id="lab" className="mb-16 scroll-mt-20">
      {/* Section Header */}
      <div className="mb-2 flex items-center gap-4">
        <h2 className="text-lead whitespace-nowrap">LAB</h2>
        <Divider className="flex-1" />
        <Link
          href="/lab"
          className="flex items-center gap-1 text-ui font-medium text-muted-foreground transition-colors hover:text-link"
        >
          All {EXHIBITS.length} specimens
          <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* Section Description */}
      <p className="text-ui mb-8 text-muted-foreground">
        Quick, live studies of animation and interaction you can play with.
      </p>

      {/* Featured exhibits — single column until lg so hairline rows stay full */}
      <div className="grid grid-cols-1 border-l border-t border-border lg:grid-cols-3">
        {featured.map((exhibit) => (
          <ExhibitTile key={exhibit.slug} exhibit={exhibit} />
        ))}
      </div>
    </section>
  );
}
