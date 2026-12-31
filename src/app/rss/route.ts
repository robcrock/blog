import { SITE_URL } from "@/shared/lib/constants";
import { postFeedResponse } from "@/shared/lib/rss";
import { getAllPosts } from "@/features/content";

export const dynamic = "force-static";

export function GET() {
  return postFeedResponse(getAllPosts(), SITE_URL);
}
