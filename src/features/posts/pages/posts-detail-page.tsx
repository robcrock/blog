import { Container } from "@/design-system/components/container";
import { Divider } from "@/design-system/components/divider";
import type { Post } from "@/features/content";
import { MDXContent } from "@/features/posts/mdx-content";
import { format } from "date-fns";
import Link from "next/link";

interface PostsDetailPageProps {
  post: Post;
}

export function PostsDetailPage({ post }: PostsDetailPageProps) {
  return (
    <div className="pt-8 pb-16">
      <Container>
        <div className="space-y-4">
          {/* Back Navigation - matches Container from posts page */}
          <Link
            href="/posts"
            className="text-ui text-muted-foreground hover:text-link inline-flex items-center gap-2 font-medium transition-colors"
          >
            ← All posts
          </Link>
          <article className="mx-auto grid w-full max-w-215 grid-cols-[1fr_min(700px,100%)_1fr]">
            {/* Post Header */}
            <header className="col-span-3 mb-8 md:col-span-1 md:col-start-2">
              <div className="text-ui text-muted-foreground mb-4 flex flex-col gap-1 font-medium md:flex-row md:items-center md:gap-4">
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
              <h1 className="text-title font-bold">{post.title}</h1>
            </header>

            {/* Post Content */}
            <MDXContent source={post.body.raw} />

            {/* Post Footer */}
            <footer className="col-span-3 mt-16 md:col-span-1 md:col-start-2">
              <Divider />
              <div className="pt-8">
                <Link
                  href="/posts"
                  className="text-ui text-muted-foreground hover:text-link inline-flex items-center gap-2 font-medium transition-colors"
                >
                  ← Back to all posts
                </Link>
              </div>
            </footer>
          </article>
        </div>
      </Container>
    </div>
  );
}
