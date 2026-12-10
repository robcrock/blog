import { designSystemMetadata } from "@/features/design-system/catalog";
import { DesignSystemDocument } from "@/features/design-system/design-system-document";

export const metadata = designSystemMetadata("/design-system/components");

export default function ComponentsPage() {
  return <DesignSystemDocument path="/design-system/components" />;
}
