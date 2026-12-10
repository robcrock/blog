import type { ReactNode } from "react";

import { DesignSystemNav } from "@/features/design-system/design-system-nav";
import { DesignSystemOutline } from "@/features/design-system/design-system-outline";
import Container from "@/shared/layout/container";

export default function DesignSystemLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="pt-8 pb-20 md:flex md:items-start md:justify-center md:gap-10">
      <DesignSystemNav />
      <Container className="w-full max-w-2xl min-w-0 md:w-auto md:flex-1">
        {children}
      </Container>
      <DesignSystemOutline />
    </div>
  );
}
