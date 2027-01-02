import Link from "next/link";

import { Button } from "@/design-system/components/button";
import { Divider } from "@/design-system/components/divider";
import {
  renderSocialIcon,
  type SocialLink,
} from "@/design-system/social-icons";

export function SiteFooter({ links }: { links: readonly SocialLink[] }) {
  return (
    <>
      <Divider />
      <footer className="py-4 md:py-8">
        <div className="flex items-center justify-between">
          <Link
            href="/design-system"
            className="text-ui text-muted-foreground hover:text-link focus-visible:ring-primary rounded font-medium transition-colors duration-200 focus-visible:ring-2 focus-visible:outline-hidden"
          >
            Design system
          </Link>
          <div className="flex items-center">
            {links.map(({ href, icon }) => (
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
