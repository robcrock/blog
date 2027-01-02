import { PostImage } from "@/design-system/components/post-image";

import { postImageUsage, UsageNotes } from "./usage-notes";

export function PostImageSpecimen() {
  return (
    <div className="flex flex-col gap-8">
      <UsageNotes notes={postImageUsage} />
      <PostImage
        src="/images/design-system/article-image.png"
        alt="Article image"
      />
    </div>
  );
}
