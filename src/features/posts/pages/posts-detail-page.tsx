import { Divider } from "@/design-system/components/divider";
import Container from "@/shared/layout/container";
import { MDXContent } from "@/features/posts/mdx-content";
import type { Post } from "@/features/content";
import { format } from "date-fns";
import Link from "next/link";

interface PostsDetailPageProps {
  post: Post;
}

export function PostsDetailPage({ post }: PostsDetailPageProps) {
  return (
    <Container className="pt-8 pb-16 space-y-4">
      {/* Back Navigation - matches Container from posts page */}
      <Link
        href="/posts"
        className="inline-flex gap-2 items-center text-ui font-medium transition-colors text-muted-foreground hover:text-link"
      >
        ← All posts
      </Link>
      <article className="grid grid-cols-[1fr_min(700px,100%)_1fr] w-full max-w-215 mx-auto">
        {/* Post Header */}
        <header className="col-span-3 md:col-start-2 md:col-span-1 mb-8">
          <div className="mb-4 flex flex-col gap-1 text-ui font-medium text-muted-foreground md:flex-row md:items-center md:gap-4">
            <span className="uppercase max-md:whitespace-nowrap">
              {post.topic}
            </span>
            <span className="max-md:hidden">•</span>
            <time dateTime={post.date} className="max-md:whitespace-nowrap">
              {format(new Date(post.date), "MMMM d, yyyy")}
            </time>
            <span className="max-md:hidden">•</span>
            <span className="max-md:whitespace-nowrap">
              {post.readingTime} min read
            </span>
          </div>
          <h1 className="text-title font-bold">
            {post.title}
          </h1>
        </header>

        {/* Post Content */}
        <MDXContent source={post.body.raw} />

        {/* Post Footer */}
        <footer className="col-span-3 md:col-start-2 md:col-span-1 mt-16">
          <Divider />
          <div className="pt-8">
            <Link
              href="/posts"
              className="inline-flex gap-2 items-center text-ui font-medium transition-colors text-muted-foreground hover:text-link"
            >
              ← Back to all posts
            </Link>
          </div>
        </footer>
      </article>
    </Container>
  );
}
