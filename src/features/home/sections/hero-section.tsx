import { Button } from "@/design-system/components/button";
import { SOCIAL_LINKS } from "@/shared/lib/constants";
import { renderSocialIcon } from "@/shared/lib/social-icons";
import Link from "next/link";

import InteractiveDotGrid from "../components/interactive-dot-grid";

const HeroSection = () => {
  return (
    <section
      id="hero-section"
      className="grid overflow-hidden relative grid-cols-1 mb-16 md:mb-24 md:h-[75vh] md:min-h-160 md:grid-cols-2"
    >
      {/* Left col: dot grid fills the full column */}
      <div className="overflow-hidden aspect-square md:aspect-auto md:h-full">
        <InteractiveDotGrid />
      </div>

      {/* Right col: name, tagline, socials — vertically centered */}
      <div className="flex flex-col gap-8 py-10 md:px-10 md:pt-44 lg:px-14">
        <div>
          <h1 className="text-display font-bold">
            Robert
            <br />
            Crocker
          </h1>
          <p className="text-lead mt-3 text-muted-foreground">
            Craft obsessed developer who designs.
          </p>
          <p className="text-body mt-2 max-w-md font-normal text-muted-foreground">
            Senior frontend engineer at Abbott. Previously Helix and product
            engineer for Apple, Nike, and IBM via Vizsimply.
          </p>
        </div>

        <div className="flex gap-2 items-center">
          {SOCIAL_LINKS.map(({ href, icon }) => (
            <Button
              key={href}
              variant="ghost"
              size="icon-lg"
              render={<Link href={href} />}
            >
              {renderSocialIcon({ iconName: icon, size: 24 })}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
