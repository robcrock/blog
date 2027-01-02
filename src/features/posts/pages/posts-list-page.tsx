import { Container } from "@/design-system/components/container";
import type { Post } from "@/features/content";
import { format } from "date-fns";
import Link from "next/link";

interface PostsListPageProps {
  posts: Post[];
}

export function PostsListPage({ posts }: PostsListPageProps) {
  return (
    <div className="pt-8 pb-16">
      <Container>
        {/* Page Header */}
        <header className="mb-4 md:mb-8">
          <Link
            href="/"
            className="text-ui text-muted-foreground hover:text-link mb-4 inline-flex items-center gap-2 font-medium transition-colors"
          >
            ← Back to home
          </Link>
          <h1 className="text-title mb-4 font-bold">Posts</h1>
          <div className="text-muted-foreground max-w-2xl">
            <p className="text-lead">
              Thoughts on frontend development, CSS tricks, and lessons learned
              from building user interfaces.
            </p>
          </div>
        </header>

        {/* Posts List */}
        <ul className="space-y-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={post.url}
                className="hover:bg-muted hover:shadow-subtle hover:border-primary flex flex-col rounded-lg border px-8 py-8"
                prefetch={true}
              >
                <div className="text-ui text-muted-foreground mb-4 flex justify-between font-medium">
                  <span>{post.topic}</span>
                  <div className="flex items-center gap-2">
                    <span>{post.readingTime} min</span>
                    <span>{format(new Date(post.date), "MMM d, y")}</span>
                  </div>
                </div>
                <div className="text-heading font-bold">{post.title}</div>
                {post.description && (
                  <p className="text-body text-muted-foreground">
                    {post.description}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>

        {posts.length === 0 && (
          <div className="text-muted-foreground py-16 text-center">
            <p>No posts yet. Check back soon!</p>
          </div>
        )}
      </Container>
    </div>
  );
}
