import { MDXBody } from "@/features/posts/mdx-content";

import { ContentView } from "./content-view";

const codeSampleSource = `\`\`\`tsx
export function example() {
  return "Code block";
}
\`\`\`
`;

export async function Content() {
  return <ContentView codeSample={<MDXBody source={codeSampleSource} />} />;
}
