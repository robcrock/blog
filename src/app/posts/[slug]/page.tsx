import { PostsDetailPage } from "@/features/posts";
import { SITE_URL } from "@/shared/lib/constants";
import { pageAlternates } from "@/shared/lib/page-alternates";
import { getAllPosts } from "@/features/content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts()
    .filter((post) => post.published)
    .map((post) => ({
      slug: post.slug,
    }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getAllPosts().find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const url = `${SITE_URL}/posts/${slug}`;
  const ogImage = "/og-image.png";

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: ["Robert Crocker"],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
    alternates: pageAlternates(`/posts/${slug}`),
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getAllPosts().find((p) => p.slug === slug && p.published);

  if (!post) {
    notFound();
  }

  return <PostsDetailPage post={post} />;
}
