import { getDesignSystemSample } from "@/features/content";
import { MDXBody } from "@/features/posts/mdx-content";

import { ContentView } from "./content-view";

export async function Content() {
  const sample = getDesignSystemSample();

  return <ContentView codeSample={<MDXBody source={sample.body.raw} />} />;
}
