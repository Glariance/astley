import { POSTS, postBySlug } from "@/lib/posts";
import { buildPageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import BlogPostPage from "@/views/blog/BlogPostPage";
import type { Metadata } from "next";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return {};
  return buildPageMetadata({
    title: `${post.title} — Astley Journal`,
    description: post.excerpt,
    path: `/blog/${slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();
  return <BlogPostPage post={post} />;
}
