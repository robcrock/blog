import { designSystemMetadata } from "@/features/design-system/catalog";
import { DesignSystemDocument } from "@/features/design-system/design-system-document";
import Link from "next/link";

export const metadata = designSystemMetadata("/design-system");

const linkClass =
  "text-link underline underline-offset-4 wrap-anywhere hover:decoration-2";

export default function DesignSystemAboutPage() {
  return (
    <DesignSystemDocument path="/design-system">
      <div className="text-body mt-4 space-y-4 text-pretty">
        <p>
          The whole system on one page, rendered from the live components and
          tokens. Numbers on this page are read from the painted elements.
        </p>
        <p className="text-ui">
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
    </DesignSystemDocument>
  );
}
