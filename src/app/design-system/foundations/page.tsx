import { designSystemMetadata } from "@/features/design-system/catalog";
import { DesignSystemDocument } from "@/features/design-system/design-system-document";

export const metadata = designSystemMetadata("/design-system/foundations");

export default function FoundationsPage() {
  return <DesignSystemDocument path="/design-system/foundations" />;
}
