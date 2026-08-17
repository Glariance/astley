export const SITE = {
  name: "Astley Home Interiors",
  shortName: "Astley",
  tagline: "Bespoke furniture & interior design, crafted to last generations.",
  description:
    "Astley Home Interiors designs and crafts luxury bespoke sofas, beds, dining and more — premium materials, made-to-measure, delivered worldwide.",
  email: "hello@astleyhome.com",
  phone: "+44 20 7946 0123",
  whatsapp: "447700900123", // E.164 without +
  address: "12 Mayfair Mews, London W1K 5AB, United Kingdom",
  hours: "Mon–Sat, 10:00 – 19:00",
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/",
  },
};

export const whatsappLink = (msg = "Hello Astley, I'd like to enquire about your collection.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;