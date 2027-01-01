import Container from "@/shared/layout/container";
import type { Post } from "@/features/content";
import { format } from "date-fns";
import Link from "next/link";

interface PostsListPageProps {
  posts: Post[];
}

export function PostsListPage({ posts }: PostsListPageProps) {
  return (
    <Container className="pt-8 pb-16">
      {/* Page Header */}
      <header className="mb-4 md:mb-8">
        <Link
          href="/"
          className="inline-flex gap-2 items-center mb-4 text-ui font-medium transition-colors text-muted-foreground hover:text-link"
        >
          ← Back to home
        </Link>
        <h1 className="text-title mb-4 font-bold">
          Posts
        </h1>
        <div className="max-w-2xl text-muted-foreground">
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
              className="flex flex-col px-8 py-8 rounded-lg border hover:bg-muted hover:shadow-subtle hover:border-primary"
              prefetch={true}
            >
              <div className="flex justify-between mb-4 text-ui font-medium text-muted-foreground">
                <span>{post.topic}</span>
                <div className="flex gap-2 items-center">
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
        <div className="py-16 text-center text-muted-foreground">
          <p>No posts yet. Check back soon!</p>
        </div>
      )}
    </Container>
  );
}
