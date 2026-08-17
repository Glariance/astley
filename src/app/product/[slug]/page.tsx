import { PRODUCTS, productBySlug, productsByCategory, categoryBySlug } from "@/lib/catalog";
import { getProductSeo } from "@/lib/seo-content";
import {
  buildPageMetadata,
  breadcrumbJsonLd,
  faqJsonLd,
  productJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { imgSrc } from "@/lib/img";
import { notFound } from "next/navigation";
import ProductPage from "@/views/product/ProductPage";
import type { Metadata } from "next";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return {};
  const category = categoryBySlug(product.category);
  const seo = getProductSeo(product, category?.name ?? "Furniture");
  return buildPageMetadata({
    title: seo.metaTitle,
    description: seo.metaDescription,
    path: `/product/${slug}`,
    image: imgSrc(product.image),
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();

  const category = categoryBySlug(product.category);
  const related = productsByCategory(product.category).filter((x) => x.slug !== slug).slice(0, 4);
  const seo = getProductSeo(product, category?.name ?? "Furniture");

  const crumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    ...(category
      ? [{ name: category.name, path: `/category/${category.slug}` }]
      : []),
    { name: product.name, path: `/product/${product.slug}` },
  ]);

  const productSchema = productJsonLd({
    name: product.name,
    slug: product.slug,
    description: seo.seoDescription,
    sku: product.sku,
    price: product.price,
    salePrice: product.salePrice,
    currency: product.currency,
    image: imgSrc(product.image),
    categoryName: category?.name,
  });

  return (
    <>
      <JsonLd data={[crumbs, productSchema, faqJsonLd(seo.faqs)]} />
      <ProductPage product={product} category={category} related={related} seo={seo} />
    </>
  );
}
