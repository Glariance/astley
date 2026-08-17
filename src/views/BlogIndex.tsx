import Link from "next/link";
import { imgSrc } from "@/lib/img";import { PageHero } from "@/components/PageHero";
import { POSTS } from "@/lib/posts";


export default function BlogIndex() {
  return (
    <>
      <PageHero eyebrow="The journal" title="Notes from the atelier" />
      <div className="px-6 lg:px-12 py-16 max-w-screen-xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {POSTS.map(p => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
            <div className="aspect-[4/3] overflow-hidden bg-cream">
              <img src={imgSrc(p.image)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="mt-5">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {p.author}</div>
              <h2 className="mt-2 font-display text-2xl group-hover:text-primary transition-colors">{p.title}</h2>
              <p className="mt-3 text-sm text-foreground/75 leading-relaxed">{p.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}