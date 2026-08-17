"use client";

import { PageHero } from "@/components/PageHero";
import { SeoFaq } from "@/components/seo/SeoFaq";
import { GLOBAL_FAQS } from "@/lib/seo-content";
import Link from "next/link";

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="Help" title="Frequently asked questions" />
      <div className="px-6 lg:px-12 py-16 max-w-3xl mx-auto">
        <p className="text-foreground/75 leading-relaxed mb-10">
          Answers to common questions about bespoke furniture, delivery, fabrics and visiting our London
          showroom. For product-specific questions, see individual product pages or{" "}
          <Link href="/contact" className="story-link">
            contact the atelier
          </Link>
          .
        </p>
        <SeoFaq faqs={GLOBAL_FAQS} title="General enquiries" />
        <div className="mt-12 pt-8 border-t border-border">
          <h2 className="font-display text-2xl mb-4">Shop by collection</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/category/bespoke-sofa" className="story-link">Bespoke sofas</Link>
            <Link href="/category/beds" className="story-link">Beds</Link>
            <Link href="/category/dining-tables" className="story-link">Dining tables</Link>
            <Link href="/category/arm-chairs" className="story-link">Arm chairs</Link>
            <Link href="/shop" className="story-link">All collections</Link>
          </div>
        </div>
      </div>
    </>
  );
}
