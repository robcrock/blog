import { PostsListPage } from "@/features/posts";
import { pageAlternates } from "@/shared/lib/page-alternates";
import { getAllPosts } from "@/features/content";
import { compareDesc } from "date-fns";

export const metadata = {
  title: "Posts",
  description:
    "Thoughts on frontend development, design, and building great user interfaces.",
  alternates: pageAlternates("/posts"),
};

export default function PostsPage() {
  const posts = getAllPosts()
    .filter((post) => post.published)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)));

  return <PostsListPage posts={posts} />;
}
