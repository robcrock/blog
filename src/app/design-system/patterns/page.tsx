import { designSystemMetadata } from "@/features/design-system/catalog";
import { DesignSystemDocument } from "@/features/design-system/design-system-document";

export const metadata = designSystemMetadata("/design-system/patterns");

export default function PatternsPage() {
  return <DesignSystemDocument path="/design-system/patterns" />;
}
