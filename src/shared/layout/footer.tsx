import { Button } from "@/design-system/components/button";
import { Divider } from "@/design-system/components/divider";
import { SOCIAL_LINKS } from "@/shared/lib/constants";
import { renderSocialIcon } from "@/shared/lib/social-icons";
import Link from "next/link";

export default function Footer() {
  return (
    <>
      <Divider />
      <footer className="py-4 md:py-8">
        <div className="flex items-center justify-between">
          <Link
            href="/design-system"
            className="rounded text-ui font-medium text-muted-foreground transition-colors duration-200 hover:text-link focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
          >
            Design system
          </Link>
          <div className="flex items-center">
            {SOCIAL_LINKS.map(({ href, icon }) => (
              <Button
                key={href}
                variant="ghost"
                size="icon"
                render={<Link href={href} />}
              >
                {renderSocialIcon({ iconName: icon, size: 20 })}
              </Button>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
