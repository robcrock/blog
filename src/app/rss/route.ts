import { SITE_URL } from "@/shared/lib/constants";
import { postFeedResponse } from "@/shared/lib/rss";
import { allPosts } from "contentlayer/generated";

export const dynamic = "force-static";

export function GET() {
  return postFeedResponse(allPosts, SITE_URL);
}
