import Logo from "@/shared/brand/logo";

export function LogoSpecimen() {
  return (
    <figure>
      <Logo />
      <figcaption className="text-muted-foreground mt-3 font-mono text-xs">
        Logo
      </figcaption>
    </figure>
  );
}
