import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { postBySlug, POSTS } from "@/lib/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = postBySlug(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${loaderData.post.title} — Astley Journal` },
      { name: "description", content: loaderData.post.excerpt },
      { property: "og:title", content: loaderData.post.title },
      { property: "og:description", content: loaderData.post.excerpt },
      { property: "og:image", content: loaderData.post.image },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `/blog/${loaderData.post.slug}` },
    ] : [],
    links: loaderData ? [{ rel: "canonical", href: `/blog/${loaderData.post.slug}` }] : [],
    scripts: loaderData ? [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: loaderData.post.title,
        datePublished: loaderData.post.date,
        author: { "@type": "Person", name: loaderData.post.author },
        image: loaderData.post.image,
      }),
    }] : [],
  }),
  errorComponent: ({ error }) => <div className="p-12 text-center">{error.message}</div>,
  notFoundComponent: () => (
    <div className="px-6 py-24 text-center"><h1 className="font-display text-4xl">Article not found</h1><Link to="/blog" className="mt-6 inline-block text-primary story-link">Back to journal</Link></div>
  ),
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  const related = POSTS.filter(p => p.slug !== post.slug).slice(0, 2);
  return (
    <>
      <article className="px-6 lg:px-12 py-16 max-w-3xl mx-auto">
        <div className="text-xs uppercase tracking-[0.25em] text-primary mb-4"><Link to="/blog">The Journal</Link></div>
        <h1 className="font-display text-4xl md:text-5xl text-balance">{post.title}</h1>
        <div className="mt-5 text-sm text-muted-foreground">{new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {post.author}</div>
        <img src={post.image} alt={post.title} className="mt-10 aspect-[3/2] object-cover w-full" />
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
                <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group">
                  <div className="aspect-[3/2] overflow-hidden"><img src={p.image} alt={p.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" /></div>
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