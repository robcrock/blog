import { Logo } from "@/design-system/components/logo";

export function LogoSpecimen() {
  return (
    <figure>
      <Logo />
      <figcaption className="text-muted-foreground text-label mt-2 font-mono">
        Logo
      </figcaption>
    </figure>
  );
}
