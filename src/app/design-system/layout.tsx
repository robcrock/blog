import type { ReactNode } from "react";

import { Container } from "@/design-system/components/container";
import { DesignSystemNav } from "@/features/design-system/design-system-nav";
import { DesignSystemOutline } from "@/features/design-system/design-system-outline";

export default function DesignSystemLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="pt-8 pb-16 md:flex md:items-start md:justify-center md:gap-8">
      <DesignSystemNav />
      <Container className="w-full max-w-2xl min-w-0 md:w-auto md:flex-1">
        {children}
      </Container>
      <DesignSystemOutline />
    </div>
  );
}
