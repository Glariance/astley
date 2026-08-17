import { CATEGORIES, categoryBySlug, productsByCategory } from "@/lib/catalog";
import { getCategorySeo } from "@/lib/seo-content";
import {
  buildPageMetadata,
  breadcrumbJsonLd,
  collectionJsonLd,
  faqJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { imgSrc } from "@/lib/img";
import { notFound } from "next/navigation";
import CategoryPage from "@/views/category/CategoryPage";
import type { Metadata } from "next";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) return {};
  const seo = getCategorySeo(slug, category.name, category.blurb);
  return buildPageMetadata({
    title: seo.metaTitle,
    description: seo.metaDescription,
    path: `/category/${slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();

  const products = productsByCategory(slug);
  const seo = getCategorySeo(slug, category.name, category.blurb);
  const relatedCategories = seo.relatedSlugs
    .map((s) => categoryBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: category.name, path: `/category/${slug}` },
  ]);

  const collection = collectionJsonLd({
    name: category.name,
    slug: category.slug,
    description: seo.metaDescription,
    image: imgSrc(category.image),
  });

  return (
    <>
      <JsonLd data={[breadcrumbs, collection, faqJsonLd(seo.faqs)]} />
      <CategoryPage
        category={category}
        products={products}
        seo={seo}
        relatedCategories={relatedCategories}
      />
    </>
  );
}
