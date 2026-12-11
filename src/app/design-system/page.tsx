import { designSystemMetadata } from "@/features/design-system/catalog";
import { DesignSystemDocument } from "@/features/design-system/design-system-document";
import Link from "next/link";

export const metadata = designSystemMetadata("/design-system");

const linkClass =
  "text-primary underline underline-offset-4 wrap-anywhere hover:decoration-2";

export default function DesignSystemAboutPage() {
  return (
    <DesignSystemDocument path="/design-system">
      <div className="mt-6 space-y-4 text-base leading-relaxed text-pretty">
        <p>
          This is the small design system behind my site, robcrock.com. It
          covers the foundations (tokens and styles), the components, and the
          patterns I use. They are rendered from the live code, and tests fail
          if this page drifts from the CSS or the components.
        </p>
        <p>
          Nielsen Norman Group notes that a design system can cost a portfolio
          more than it saves. I still keep one. It keeps the site consistent,
          and it shows how I would run a system at scale.
        </p>
        <p>
          The reference for how this page is organized is Nielsen Norman
          Group&apos;s{" "}
          <a
            href="https://www.nngroup.com/articles/design-systems-101/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Design Systems 101
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .{" "}
          <a
            href="https://blog.maximeheckel.com/design/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Maxime Heckel&apos;s design page
            <span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          is the other credit.
        </p>
        <div>
          <h2 className="text-muted-foreground font-mono text-xs">
            Machine-readable
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            <Link href="/design-system/tokens.json" className={linkClass}>
              tokens.json
            </Link>{" "}
            is the token export.{" "}
            <Link href="/llms.txt" className={linkClass}>
              llms.txt
            </Link>{" "}
            lists the pages.
          </p>
        </div>
      </div>
    </DesignSystemDocument>
  );
}
