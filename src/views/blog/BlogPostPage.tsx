"use client";
import { imgSrc } from "@/lib/img";
import Link from "next/link";
import type { Post } from "@/lib/posts";
import { POSTS } from "@/lib/posts";

export default function BlogPostPage({ post }: { post: Post }) {
  const related = POSTS.filter(p => p.slug !== post.slug).slice(0, 2);
  return (
    <>
      <article className="px-6 lg:px-12 py-16 max-w-3xl mx-auto">
        <div className="text-xs uppercase tracking-[0.25em] text-primary mb-4"><Link href="/blog">The Journal</Link></div>
        <h1 className="font-display text-4xl md:text-5xl text-balance">{post.title}</h1>
        <div className="mt-5 text-sm text-muted-foreground">{new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {post.author}</div>
        <img src={imgSrc(post.image)} alt={post.title} className="mt-10 aspect-[3/2] object-cover w-full" />
        <div className="mt-10 text-lg text-foreground/85 leading-relaxed space-y-6">
          {post.body.split("\n").map((para: string, i: number) => <p key={i}>{para}</p>)}
        </div>
      </article>
      {related.length > 0 && (
        <section className="bg-cream py-16">
          <div className="px-6 lg:px-12 max-w-screen-xl mx-auto">
            <h2 className="font-display text-3xl mb-8">Continue reading</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {related.map(p => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
                  <div className="aspect-[3/2] overflow-hidden"><img src={imgSrc(p.image)} alt={p.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" /></div>
                  <h3 className="mt-4 font-display text-2xl group-hover:text-primary">{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
