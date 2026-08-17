import type { PolicyPageProps } from "@/components/PolicyPage";
import { SITE } from "@/lib/site";

const LEGAL_RELATED = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/cookies", label: "Cookie Policy" },
];

const ORDER_RELATED = [
  { href: "/shipping", label: "Shipping & Delivery" },
  { href: "/returns", label: "Returns" },
  { href: "/refund", label: "Refunds" },
  { href: "/warranty", label: "Warranty" },
  { href: "/terms", label: "Terms & Conditions" },
];

const UPDATED = "23 June 2026";

export const PRIVACY_POLICY: PolicyPageProps = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  sub: "How we collect, use and protect your personal information.",
  updated: UPDATED,
  relatedLinks: [...LEGAL_RELATED.filter((l) => l.href !== "/privacy"), ...ORDER_RELATED.slice(0, 2)],
  sections: [
    {
      heading: "Who we are",
      paragraphs: [
        `Astley Home Interiors (“Astley”, “we”, “us”) is a bespoke furniture maker and interior design studio based in London. Our registered address is ${SITE.address}.`,
        "This policy explains how we handle personal data when you visit our website, create an account, place an order, request a quote or contact our studio.",
      ],
    },
    {
      heading: "Information we collect",
      paragraphs: ["We may collect the following categories of personal data:"],
      list: [
        "Identity and contact details — name, email address, telephone number and delivery address.",
        "Order and commission information — products ordered, fabric choices, room measurements and project notes.",
        "Account data — login credentials and wishlist or saved preferences if you register.",
        "Communications — messages you send via contact forms, email, WhatsApp or showroom visits.",
        "Technical data — IP address, browser type, device information and pages visited (see our Cookie Policy).",
        "Payment information — processed securely by our payment provider; we do not store full card numbers on our servers.",
      ],
    },
    {
      heading: "How we use your information",
      paragraphs: ["We use personal data to:"],
      list: [
        "Process orders, bespoke commissions and trade enquiries.",
        "Arrange delivery, installation and aftercare.",
        "Respond to questions and provide design consultations.",
        "Send order updates and, where you have opted in, marketing communications.",
        "Improve our website, products and client experience.",
        "Comply with legal, tax and accounting obligations.",
      ],
    },
    {
      heading: "Legal basis (UK GDPR)",
      paragraphs: [
        "We process personal data on the basis of contract performance (fulfilling your order), legitimate interests (improving our service and preventing fraud), consent (marketing emails and non-essential cookies) and legal obligation where applicable.",
      ],
    },
    {
      heading: "Sharing your data",
      paragraphs: [
        "We do not sell your personal data. We may share information with trusted partners who help us operate our business — for example payment processors, delivery partners, fabric suppliers (for bespoke orders only) and IT service providers. All partners are required to handle data securely and only for the purposes we specify.",
      ],
    },
    {
      heading: "Retention",
      paragraphs: [
        "We retain order and commission records for as long as needed to fulfil our contractual obligations, warranty commitments and statutory record-keeping requirements — typically up to seven years for financial records.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: ["Under UK data protection law you have the right to:"],
      list: [
        "Access the personal data we hold about you.",
        "Request correction of inaccurate data.",
        "Request erasure in certain circumstances.",
        "Object to or restrict processing in certain circumstances.",
        "Data portability where applicable.",
        "Withdraw consent for marketing at any time.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        `To exercise your rights or raise a privacy concern, contact us at ${SITE.email} or write to ${SITE.address}. You may also lodge a complaint with the Information Commissioner's Office (ICO) at ico.org.uk.`,
      ],
    },
  ],
};

export const TERMS_POLICY: PolicyPageProps = {
  eyebrow: "Legal",
  title: "Terms & Conditions",
  sub: "Terms of sale for Astley furniture, commissions and studio services.",
  updated: UPDATED,
  relatedLinks: [...LEGAL_RELATED.filter((l) => l.href !== "/terms"), ...ORDER_RELATED],
  sections: [
    {
      heading: "Agreement",
      paragraphs: [
        "By placing an order, requesting a bespoke commission or using our services, you agree to these Terms & Conditions. Please read them carefully before purchasing.",
        "“We”, “us” and “Astley” refer to Astley Home Interiors. “You” refers to the client or account holder.",
      ],
    },
    {
      heading: "Products and bespoke commissions",
      paragraphs: [
        "Our collection includes made-to-order and bespoke furniture crafted in our London atelier. Product images are representative; natural materials such as timber, leather and linen may vary in grain, tone and texture.",
        "Bespoke commissions are made to your agreed specification. Once production has commenced, changes may not be possible and could incur additional charges.",
      ],
    },
    {
      heading: "Pricing and payment",
      paragraphs: [
        "All prices are shown in GBP and include VAT where applicable. Delivery charges are confirmed at checkout or in your written quotation.",
        "Bespoke and made-to-order pieces typically require a 50% deposit to commence production, with the balance due before delivery unless otherwise agreed in writing.",
        "We accept major credit and debit cards and bank transfer for trade accounts. Payment must be received in full before release of goods unless credit terms have been agreed.",
      ],
    },
    {
      heading: "Lead times",
      paragraphs: [
        "Lead times are estimates confirmed at order and vary by product, fabric and workshop schedule. We will keep you informed of any material delay. Time is not of the essence unless expressly agreed in writing.",
      ],
    },
    {
      heading: "Delivery",
      paragraphs: [
        "UK delivery is arranged by our white-glove two-person team. You are responsible for ensuring access to the delivery room. Please see our Shipping & Delivery page for full details.",
      ],
    },
    {
      heading: "Cancellations",
      paragraphs: [
        "Stocked items may be cancelled before dispatch. Bespoke and made-to-order commissions may be cancelled within 48 hours of order confirmation; after this period, deposits are non-refundable once materials have been ordered or work has begun.",
      ],
    },
    {
      heading: "Returns, refunds and warranty",
      paragraphs: [
        "Returns and refunds are governed by our Returns and Refund policies. All Astley frames are covered by our structural warranty — see our Warranty page for full terms.",
      ],
    },
    {
      heading: "Limitation of liability",
      paragraphs: [
        "We are responsible for loss or damage caused by our negligence or breach of contract. We are not liable for indirect or consequential loss. Nothing in these terms limits your statutory rights as a consumer.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of England and Wales. Disputes are subject to the exclusive jurisdiction of the courts of England and Wales.",
      ],
    },
  ],
};

export const COOKIES_POLICY: PolicyPageProps = {
  eyebrow: "Legal",
  title: "Cookie Policy",
  sub: "How this website uses cookies and similar technologies.",
  updated: UPDATED,
  relatedLinks: LEGAL_RELATED.filter((l) => l.href !== "/cookies"),
  sections: [
    {
      heading: "What are cookies?",
      paragraphs: [
        "Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences and understand how it is used.",
      ],
    },
    {
      heading: "How we use cookies",
      paragraphs: ["Astley Home Interiors uses cookies to:"],
      list: [
        "Enable essential site functionality such as shopping cart and account sessions.",
        "Remember your preferences where applicable.",
        "Measure site traffic and performance so we can improve the experience.",
        "Support security and fraud prevention.",
      ],
    },
    {
      heading: "Types of cookies we use",
      paragraphs: ["We use the following categories:"],
      list: [
        "Strictly necessary — required for the website to function; cannot be switched off.",
        "Functional — remember choices you make, such as region or login state.",
        "Analytics — help us understand how visitors use the site (aggregated, anonymous data where possible).",
        "Marketing — only used if you consent, to measure advertising effectiveness.",
      ],
    },
    {
      heading: "Managing cookies",
      paragraphs: [
        "You can control cookies through your browser settings. Blocking strictly necessary cookies may affect cart, checkout and account features.",
        "On your first visit you may be presented with a cookie preference choice. You can update your preferences at any time by clearing site data or contacting us.",
      ],
    },
    {
      heading: "Third-party cookies",
      paragraphs: [
        "Some cookies are set by third-party services we use — for example payment providers and analytics tools. These parties have their own privacy policies.",
      ],
    },
    {
      heading: "More information",
      paragraphs: [
        `For questions about cookies, contact ${SITE.email}. For how we use personal data, see our Privacy Policy.`,
      ],
    },
  ],
};

export const SHIPPING_POLICY: PolicyPageProps = {
  eyebrow: "Logistics",
  title: "Shipping & Delivery",
  sub: "White-glove delivery across the UK and international freight on request.",
  updated: UPDATED,
  relatedLinks: ORDER_RELATED.filter((l) => l.href !== "/shipping"),
  sections: [
    {
      heading: "UK delivery",
      paragraphs: [
        "Complimentary UK mainland delivery is available on orders over £1,500. All deliveries are made by our two-person white-glove team.",
        "We will contact you to arrange a delivery date once your order is ready. Standard lead times are confirmed at order — typically 4–10 weeks for made-to-order pieces.",
      ],
    },
    {
      heading: "What to expect",
      paragraphs: ["Our delivery team will:"],
      list: [
        "Deliver to the room of your choice on the ground floor or via agreed access.",
        "Unpack and position your furniture.",
        "Remove packaging for recycling where possible.",
        "Invite you to inspect your piece on delivery.",
      ],
    },
    {
      heading: "Access and preparation",
      paragraphs: [
        "Please ensure doorways, stairwells and lifts can accommodate your piece. If access is restricted, contact us before delivery so we can advise.",
        "You must be present to accept delivery and sign confirmation. If re-delivery is required due to failed access or absence, additional charges may apply.",
      ],
    },
    {
      heading: "International shipping",
      paragraphs: [
        "We deliver worldwide. International orders are carefully crated and shipped via specialist furniture freight. Costs and lead times are quoted per project.",
        "Import duties, taxes and customs clearance are the responsibility of the recipient unless otherwise stated in your quotation.",
      ],
    },
    {
      heading: "Inspection on delivery",
      paragraphs: [
        "Please inspect your order on delivery and note any transit damage on the delivery documentation. Report concerns within 48 hours to hello@astleyhome.com with photographs.",
      ],
    },
  ],
};

export const RETURNS_POLICY: PolicyPageProps = {
  eyebrow: "Care",
  title: "Returns Policy",
  sub: "How returns work for stocked and bespoke Astley pieces.",
  updated: UPDATED,
  relatedLinks: ORDER_RELATED.filter((l) => l.href !== "/returns"),
  sections: [
    {
      heading: "Stocked items",
      paragraphs: [
        "Ready-to-ship and in-stock items may be returned within 30 days of delivery provided they are unused, in original condition and in original packaging where possible.",
        "To initiate a return, contact hello@astleyhome.com with your order number. We will arrange collection or provide return instructions.",
      ],
    },
    {
      heading: "Bespoke and made-to-order",
      paragraphs: [
        "Bespoke sofas, custom-sized furniture and made-to-order commissions are crafted specifically for you and cannot be returned unless faulty or not made to the agreed specification.",
        "Fabric and finish samples are provided for approval before production wherever possible. Please review these carefully before confirming your order.",
      ],
    },
    {
      heading: "Exchanges",
      paragraphs: [
        "Exchanges may be offered on eligible stocked items subject to availability. Price differences and delivery charges may apply.",
      ],
    },
    {
      heading: "Condition of returned goods",
      paragraphs: [
        "Items must be free from damage, stains or odours caused after delivery. We reserve the right to refuse a return or offer a partial refund if an item is not returned in resaleable condition.",
      ],
    },
    {
      heading: "Faulty or damaged items",
      paragraphs: [
        "If your piece arrives damaged or develops a manufacturing fault, contact us within 48 hours of delivery. We will repair, replace or remake in line with our Warranty policy.",
      ],
    },
    {
      heading: "How to return",
      paragraphs: [
        `Email ${SITE.email} or call ${SITE.phone}. Our team will confirm eligibility, issue a returns authorisation and arrange collection where applicable.`,
      ],
    },
  ],
};

export const REFUND_POLICY: PolicyPageProps = {
  eyebrow: "Care",
  title: "Refund Policy",
  sub: "When refunds apply and how they are processed.",
  updated: UPDATED,
  relatedLinks: ORDER_RELATED.filter((l) => l.href !== "/refund"),
  sections: [
    {
      heading: "Approved returns",
      paragraphs: [
        "When a return is approved under our Returns Policy, we will refund the purchase price of the item to your original payment method within 14 days of receiving the goods at our atelier or warehouse.",
      ],
    },
    {
      heading: "What we refund",
      paragraphs: ["Refunds typically include:"],
      list: [
        "The product purchase price for eligible returned items.",
        "Original standard UK delivery charge where the entire order is returned due to fault or our error.",
      ],
    },
    {
      heading: "What we do not refund",
      paragraphs: ["The following are generally non-refundable:"],
      list: [
        "Bespoke and made-to-order deposits once production has commenced.",
        "Fabric or material upgrades ordered specifically for your commission.",
        "International shipping, crating and customs charges unless the return is due to our error.",
        "Return collection fees for change-of-mind returns on eligible stocked items.",
      ],
    },
    {
      heading: "Partial refunds",
      paragraphs: [
        "If an item is returned in a condition that reduces its resale value, we may offer a partial refund. You will be notified before any deduction is made.",
      ],
    },
    {
      heading: "Cancellations before dispatch",
      paragraphs: [
        "If you cancel a stocked order before it leaves our atelier, a full refund will be issued within 5–7 working days. Bespoke cancellations are subject to our Terms & Conditions.",
      ],
    },
    {
      heading: "Chargebacks",
      paragraphs: [
        "If you have a concern about your order, please contact us first — we are committed to resolving issues fairly. Unwarranted chargebacks may delay resolution and affect future orders.",
      ],
    },
  ],
};

export const WARRANTY_POLICY: PolicyPageProps = {
  eyebrow: "Our promise",
  title: "Warranty",
  sub: "Every Astley piece is built to last — and guaranteed accordingly.",
  updated: UPDATED,
  relatedLinks: ORDER_RELATED.filter((l) => l.href !== "/warranty"),
  sections: [
    {
      heading: "Our commitment",
      paragraphs: [
        "Astley furniture is designed for decades of daily use. We stand behind our craftsmanship with clear, honest warranty terms.",
      ],
    },
    {
      heading: "Structural frame warranty",
      paragraphs: [
        "All hardwood and engineered frames carry a 10-year structural warranty against manufacturing defects under normal domestic use.",
        "This covers joint failure, frame breakage and structural sag not caused by misuse or improper care.",
      ],
    },
    {
      heading: "Upholstery and finishes",
      paragraphs: [
        "Upholstery, foam, mechanisms and surface finishes are warranted for 2 years against manufacturing defects.",
        "Natural variation in timber, leather patina and fabric texture is not a defect — it is part of the character of handmade furniture.",
      ],
    },
    {
      heading: "What is not covered",
      paragraphs: ["The warranty does not cover:"],
      list: [
        "Normal wear and tear, including cushion softening over time.",
        "Damage from misuse, accidents, pets or improper cleaning products.",
        "Fading caused by direct sunlight or heat sources.",
        "Commercial use unless agreed in writing.",
        "Modifications or repairs by third parties not authorised by Astley.",
      ],
    },
    {
      heading: "Making a claim",
      paragraphs: [
        `Contact ${SITE.email} with your order number, photographs and a description of the issue. Our workshop team will assess the claim and arrange repair, replacement of components or re-upholstery as appropriate.`,
      ],
    },
    {
      heading: "Lifetime care",
      paragraphs: [
        "Beyond warranty, we offer repair, re-upholstery and refurbishment services so your Astley pieces can be cared for throughout their life. Ask our studio for a care quote.",
      ],
    },
  ],
};
