import type { Product } from "@/lib/catalog";
import type { FaqItem } from "@/lib/seo";

export type CategorySeo = {
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  faqs: FaqItem[];
  relatedSlugs: string[];
  keywords: string[];
};

export type ProductSeo = {
  metaTitle: string;
  metaDescription: string;
  seoDescription: string;
  faqs: FaqItem[];
  keywords: string[];
};

const CATEGORY_PARENT: Record<string, string> = {
  "bespoke-sofa": "Living Room",
  sofa: "Living Room",
  "arm-chairs": "Living Room",
  recliners: "Living Room",
  "coffee-tables": "Living Room",
  beds: "Bedroom",
  mattress: "Bedroom",
  "chest-of-drawers": "Bedroom",
  "dressing-tables": "Bedroom",
  "dining-tables": "Dining Room",
  "dining-sets": "Dining Room",
  "dining-chairs": "Dining Room",
};

function defaultCategorySeo(
  slug: string,
  name: string,
  blurb: string,
  relatedSlugs: string[],
): CategorySeo {
  const room = CATEGORY_PARENT[slug] ?? "Home";
  return {
    metaTitle: `${name} — Luxury Bespoke ${name} London | Astley`,
    metaDescription: `Discover ${name.toLowerCase()} handcrafted in our London atelier. ${blurb} Made to measure, FSC hardwoods, white-glove UK delivery.`,
    intro: [
      `Astley's ${name.toLowerCase()} collection brings together master craftsmanship and considered design for the ${room.toLowerCase()}. Each piece is built to order in our London workshop using kiln-dried hardwoods, natural fabrics and hand-applied finishes.`,
      blurb,
      `Whether you are furnishing a single room or commissioning a full interior, our team can tailor dimensions, upholstery and timber species to your brief. Explore the collection below or speak with the atelier about a bespoke commission.`,
    ],
    faqs: [
      {
        question: `Can Astley ${name.toLowerCase()} be made to measure?`,
        answer: `Yes. Most pieces in our ${name.toLowerCase()} range can be customised for width, depth, height and finish. Share your room dimensions and we will confirm feasibility with a written quote.`,
      },
      {
        question: `What materials are used in your ${name.toLowerCase()}?`,
        answer:
          "We work with FSC-certified walnut, oak and ash, Belgian linen, Italian bouclé and full-grain leathers — all selected for longevity and finished by hand in our atelier.",
      },
      {
        question: `How long does delivery take for ${name.toLowerCase()}?`,
        answer:
          "Lead times vary by piece, typically 4–10 weeks for made-to-order furniture. We offer white-glove two-person delivery and installation across the UK, with international shipping on request.",
      },
    ],
    relatedSlugs,
    keywords: [
      `bespoke ${name.toLowerCase()}`,
      `luxury ${name.toLowerCase()} UK`,
      `${name.toLowerCase()} London`,
      `made to measure ${name.toLowerCase()}`,
    ],
  };
}

export const CATEGORY_SEO: Record<string, CategorySeo> = {
  "bespoke-sofa": {
    ...defaultCategorySeo("bespoke-sofa", "Bespoke Sofa", "Made to your exact dimensions, fabric and form.", [
      "sofa",
      "arm-chairs",
      "coffee-tables",
    ]),
    metaTitle: "Bespoke Sofas London — Made to Measure Luxury Upholstery | Astley",
    metaDescription:
      "Commission a bespoke sofa tailored to your dimensions and fabric. Hand-built hardwood frames, feather-wrapped cushions and white-glove delivery from our London atelier.",
    intro: [
      "A bespoke sofa is the anchor of a well-considered living room. At Astley, every commission begins with how you live — seat depth, arm height, cushion fill and fabric are specified together with our design team before a single frame is cut.",
      "Frames are built from kiln-dried hardwood, joints are traditional and cushions are hand-filled for lasting comfort. Choose from our house fabrics or supply your own material (COM) for a truly personal piece.",
      "From curved statement silhouettes to tailored English roll-arm designs, explore our collection below or request a quote for a one-of-a-kind commission.",
    ],
    faqs: [
      {
        question: "How much does a bespoke sofa cost?",
        answer:
          "Bespoke sofas typically start from £4,500 depending on size, fabric and construction. We provide a detailed written quote after an initial consultation — in-showroom or at home.",
      },
      {
        question: "Can I supply my own sofa fabric?",
        answer:
          "Yes. We accept customer's-own-material (COM). Send a sample to the atelier and we will confirm yardage, suitability and lead time.",
      },
      {
        question: "What is the lead time for a bespoke sofa?",
        answer:
          "Most bespoke sofas are crafted in 8–10 weeks. Complex commissions may take 12–14 weeks. We confirm delivery windows with your order confirmation.",
      },
      {
        question: "Do you offer sofa reupholstery?",
        answer:
          "We primarily build new frames to order. For existing Astley pieces, reupholstery can be arranged — contact the atelier with your piece details.",
      },
    ],
    keywords: ["bespoke sofa London", "made to measure sofa", "luxury sofa UK", "custom upholstery"],
  },
  beds: {
    ...defaultCategorySeo("beds", "Beds", "Upholstered headboards & solid-wood frames.", [
      "mattress",
      "dressing-tables",
      "bespoke-sofa",
    ]),
    metaTitle: "Luxury Beds & Upholstered Headboards — Astley Home Interiors",
    metaDescription:
      "Shop handcrafted beds with upholstered headboards and solid hardwood frames. Made to measure in linen and walnut. Delivered and installed across the UK.",
    keywords: ["luxury beds UK", "upholstered bed London", "bespoke headboard", "solid wood bed frame"],
  },
  "dining-tables": {
    ...defaultCategorySeo("dining-tables", "Dining Tables", "Solid walnut, oak and ash, finished by hand.", [
      "dining-chairs",
      "dining-sets",
      "coffee-tables",
    ]),
    metaTitle: "Solid Wood Dining Tables — Walnut & Oak | Astley London",
    metaDescription:
      "Hand-finished dining tables in solid walnut, oak and ash. Pedestal and trestle bases, made to measure for 6–12 seats. Crafted in our London workshop.",
    keywords: ["walnut dining table", "solid wood dining table UK", "bespoke dining table London"],
  },
  sofa: defaultCategorySeo("sofa", "Sofa", "Signature silhouettes upholstered by hand.", [
    "bespoke-sofa",
    "arm-chairs",
    "coffee-tables",
  ]),
  "arm-chairs": defaultCategorySeo("arm-chairs", "Arm Chairs", "Sculptural seating for quiet corners.", [
    "sofa",
    "recliners",
    "coffee-tables",
  ]),
  recliners: defaultCategorySeo("recliners", "Recliners", "Engineered comfort, tailored finishes.", [
    "arm-chairs",
    "sofa",
    "coffee-tables",
  ]),
  "dining-sets": defaultCategorySeo("dining-sets", "Dining Sets", "Curated table + chair compositions.", [
    "dining-tables",
    "dining-chairs",
    "coffee-tables",
  ]),
  "dining-chairs": defaultCategorySeo("dining-chairs", "Dining Chairs", "Refined silhouettes, lasting comfort.", [
    "dining-tables",
    "dining-sets",
    "arm-chairs",
  ]),
  mattress: defaultCategorySeo("mattress", "Mattress", "Memory foam, orthopaedic, spring & hybrid.", [
    "beds",
    "chest-of-drawers",
    "dressing-tables",
  ]),
  "coffee-tables": defaultCategorySeo("coffee-tables", "Coffee Tables", "Quiet centrepieces in stone & timber.", [
    "sofa",
    "bespoke-sofa",
    "dining-tables",
  ]),
  "chest-of-drawers": defaultCategorySeo("chest-of-drawers", "Chest of Drawers", "Storage with architectural presence.", [
    "beds",
    "dressing-tables",
    "mattress",
  ]),
  "dressing-tables": defaultCategorySeo("dressing-tables", "Dressing Tables", "Intimate luxury for the bedroom suite.", [
    "beds",
    "chest-of-drawers",
    "mattress",
  ]),
};

export function getCategorySeo(slug: string, name: string, blurb: string): CategorySeo {
  return (
    CATEGORY_SEO[slug] ??
    defaultCategorySeo(slug, name, blurb, [])
  );
}

function defaultProductSeo(product: Product, categoryName: string): ProductSeo {
  return {
    metaTitle: `${product.name} — ${categoryName} | Astley Home Interiors`,
    metaDescription: `${product.description.slice(0, 145)}… Hand-crafted in London. ${product.delivery} lead time. ${product.warranty}.`,
    seoDescription: `The ${product.name} is part of our ${categoryName.toLowerCase()} collection, handcrafted in solid ${product.material.toLowerCase()}${product.fabric ? ` and ${product.fabric.toLowerCase()}` : ""}. ${product.description} Available in ${product.colors.join(", ")}${product.sizes ? ` with sizes including ${product.sizes.join(", ")}` : ""}.`,
    faqs: [
      {
        question: `What is the lead time for the ${product.name}?`,
        answer: `The ${product.name} is made to order with a typical lead time of ${product.delivery}. We will confirm your delivery window when you place your order.`,
      },
      {
        question: `What warranty covers the ${product.name}?`,
        answer: product.warranty + ". Full warranty terms are provided with your order confirmation.",
      },
      {
        question: `Can the ${product.name} be customised?`,
        answer:
          "Many pieces can be adjusted for dimensions, fabric and finish. Contact our atelier or use the enquiry form — we will confirm options for this piece.",
      },
    ],
    keywords: [
      product.name.toLowerCase(),
      `${categoryName.toLowerCase()} UK`,
      `luxury ${categoryName.toLowerCase()}`,
      product.material.toLowerCase(),
    ],
  };
}

export const PRODUCT_SEO: Record<string, Partial<ProductSeo>> = {
  "halcyon-curved-sofa": {
    metaTitle: "Halcyon Curved Sofa — Bespoke Bouclé Sofa London | Astley",
    metaDescription:
      "The Halcyon Curved Sofa: ivory bouclé over a solid hardwood frame, hand-finished to order. From £6,450. 8–10 week lead time. 10-year frame warranty.",
    seoDescription:
      "The Halcyon Curved Sofa is Astley's signature curved silhouette — a statement piece for contemporary living rooms. Built on a kiln-dried hardwood frame and upholstered in premium bouclé, it is available in 2-seater, 3-seater and L-shape configurations or fully bespoke dimensions.",
    faqs: [
      {
        question: "Is the Halcyon sofa available in custom sizes?",
        answer:
          "Yes. The Halcyon can be commissioned in any width and depth. Our design team will produce scaled drawings before production begins.",
      },
      {
        question: "What fabrics are available for the Halcyon?",
        answer:
          "Standard options include ivory, cream and grey bouclé. We also offer Belgian linen, full-grain leather and customer's-own-material (COM).",
      },
      {
        question: "How is the Halcyon Curved Sofa delivered?",
        answer:
          "Delivered by our white-glove two-person team with in-room placement. Packaging is removed and recycled on the day.",
      },
    ],
    keywords: ["curved sofa", "bespoke bouclé sofa", "luxury curved sofa UK", "Halcyon sofa Astley"],
  },
  "ashbury-walnut-dining-table": {
    metaTitle: "Ashbury Walnut Dining Table — Solid Wood | Astley",
    metaDescription:
      "Solid American walnut dining table on a tapered pedestal base. Natural oil finish, seats 6–10. Hand-crafted in London from £4,250.",
    seoDescription:
      "The Ashbury Walnut Dining Table pairs a solid American walnut top with a sculptural tapered pedestal base. Each table is hand-finished with natural oil and can be sized for 6, 8 or 10 seats — or made to your exact room dimensions.",
    keywords: ["walnut dining table", "pedestal dining table", "solid walnut table UK"],
  },
  "marlow-upholstered-bed": {
    metaTitle: "Marlow Upholstered Bed — Linen Wingback Bed | Astley",
    metaDescription:
      "Wingback upholstered bed in warm taupe linen on a solid ash frame. Queen, King and Super King. 5–7 week lead time.",
    keywords: ["upholstered bed UK", "linen wingback bed", "luxury bed London"],
  },
  "rivoli-leather-armchair": {
    metaTitle: "Rivoli Leather Armchair — Full Grain Leather | Astley",
    metaDescription:
      "Curved tub armchair in hand-stitched full-grain caramel leather. Solid hardwood frame. A best-selling accent chair from our London atelier.",
    keywords: ["leather armchair UK", "tub chair leather", "luxury armchair London"],
  },
  "ellingham-3-seater": {
    metaTitle: "Ellingham 3-Seater Sofa — English Roll-Arm Linen Sofa | Astley",
    metaDescription:
      "Tailored English roll-arm 3-seater sofa in linen with feather-wrapped cushions. Beech frame, hand-upholstered in London. From £3,490.",
    seoDescription:
      "The Ellingham 3-Seater is a best-selling English roll-arm sofa upholstered in natural linen over a solid beech frame. Feather-wrapped seat cushions and turned legs give a classic silhouette that suits both townhouses and country homes.",
    faqs: [
      {
        question: "Is the Ellingham sofa on sale?",
        answer:
          "The Ellingham is currently offered at a reduced price on selected linen options. Sale pricing is shown on the product page and confirmed at checkout.",
      },
      {
        question: "What sizes is the Ellingham available in?",
        answer: "The Ellingham is available as a 2-seater or 3-seater. Bespoke widths can be commissioned — contact the atelier for details.",
      },
    ],
    keywords: ["3 seater linen sofa", "English roll arm sofa UK", "luxury sofa London"],
  },
  "halcyon-coffee-table": {
    metaTitle: "Halcyon Walnut Coffee Table — Solid Wood | Astley",
    metaDescription:
      "Sculptural solid walnut coffee table with hand-rubbed oil finish. A quiet centrepiece for living rooms. Crafted in London from £1,490.",
    seoDescription:
      "The Halcyon Walnut Coffee Table is carved from a single block of solid American walnut and finished with hand-rubbed natural oil. Available in standard and large sizes to pair with Astley sofas and armchairs.",
    keywords: ["walnut coffee table UK", "solid wood coffee table", "luxury coffee table London"],
  },
  "savile-dining-chair": {
    metaTitle: "Savile Dining Chair — Oak & Linen Dining Chair | Astley",
    metaDescription:
      "Sculpted oak dining chair with linen upholstered seat. Sold in pairs, hand-finished in London. Refined silhouette for dining tables.",
    seoDescription:
      "The Savile Dining Chair combines a sculpted oak frame with a linen-upholstered seat for lasting comfort at the table. Designed to pair with Astley walnut and oak dining tables — sold in pairs.",
    keywords: ["oak dining chair UK", "linen dining chair", "luxury dining chair London"],
  },
  "serenity-memory-mattress": {
    metaTitle: "Serenity Memory Foam Mattress — Orthopaedic | Astley",
    metaDescription:
      "Pressure-relieving memory foam mattress with cool-touch knit cover. Single to Super King. 10-year warranty. Delivered across the UK.",
    seoDescription:
      "The Serenity Memory Foam Mattress uses pressure-relieving foam and a breathable cool-touch cover for consistent support. Available in Single, Queen, King and Super King to complement Astley bed frames.",
    faqs: [
      {
        question: "Does the Serenity mattress work with Astley bed frames?",
        answer:
          "Yes. The Serenity is designed to pair with Astley upholstered and solid-wood bed frames. Our team can confirm depth and slat requirements for your chosen bed.",
      },
      {
        question: "How quickly is the Serenity mattress delivered?",
        answer:
          "Memory foam mattresses are typically delivered within 1–2 weeks in mainland UK, with room-of-choice delivery available.",
      },
    ],
    keywords: ["memory foam mattress UK", "luxury mattress London", "orthopaedic mattress"],
  },
};

export function getProductSeo(product: Product, categoryName: string): ProductSeo {
  const override = PRODUCT_SEO[product.slug];
  const base = defaultProductSeo(product, categoryName);
  return {
    ...base,
    ...override,
    faqs: override?.faqs ?? base.faqs,
    keywords: override?.keywords ?? base.keywords,
  };
}

export const GLOBAL_FAQS: FaqItem[] = [
  {
    question: "How long does a bespoke commission take?",
    answer:
      "Most pieces are crafted in 6–10 weeks. Complex one-off commissions can take 12–16 weeks. We confirm a delivery window with your written quote.",
  },
  {
    question: "Do you deliver outside the UK?",
    answer:
      "Yes — we ship worldwide. International orders are crated and shipped by sea or air freight, with destination duties calculated at quote stage.",
  },
  {
    question: "Can I provide my own fabric (COM)?",
    answer:
      "Absolutely. We accept customer's-own-material for most upholstered pieces. Send a sample to the atelier and we'll confirm yardage and suitability.",
  },
  {
    question: "What warranty do you offer?",
    answer:
      "All hardwood frames carry a 10-year structural warranty. Upholstery is guaranteed for 5 years against manufacturing defect.",
  },
  {
    question: "Can I visit the showroom?",
    answer:
      "Yes — our London showroom is open Mon–Sat. Walk-ins welcome; booked appointments receive a private consultation.",
  },
  {
    question: "How is my order packaged?",
    answer:
      "Every piece is hand-wrapped in acid-free tissue, blanket-wrapped and crated for transit. White-glove install removes all packaging on the day.",
  },
  {
    question: "Do you offer an interior design service?",
    answer:
      "Yes. Our in-house studio offers full-service interior design for residential and hospitality projects — from concept to installation.",
  },
  {
    question: "Is there a trade program for designers?",
    answer:
      "Interior designers, architects and developers can apply to our trade program for preferential pricing, CAD libraries and dedicated account management.",
  },
];

export const CATEGORY_INTERNAL_LINKS = [
  { href: "/shop", label: "All collections" },
  { href: "/best-sellers", label: "Best sellers" },
  { href: "/custom-orders", label: "Bespoke commissions" },
  { href: "/services", label: "Interior design" },
  { href: "/care-guide", label: "Care guide" },
  { href: "/faq", label: "FAQ" },
] as const;
