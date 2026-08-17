import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export type PolicySection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
};

export type PolicyPageProps = {
  eyebrow: string;
  title: string;
  sub?: string;
  updated: string;
  sections: PolicySection[];
  relatedLinks?: { href: string; label: string }[];
};

export function PolicyPage({
  eyebrow,
  title,
  sub,
  updated,
  sections,
  relatedLinks = [],
}: PolicyPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} sub={sub} />
      <article className="max-w-3xl mx-auto px-6 lg:px-12 py-16 md:py-20 text-foreground/80 leading-relaxed">
        <p className="text-sm text-muted-foreground mb-10">Last updated: {updated}</p>
        <div className="space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl text-foreground mb-4">{section.heading}</h2>
              {section.paragraphs.map((paragraph, index) => (
                <p key={index} className={index > 0 ? "mt-4" : ""}>
                  {paragraph}
                </p>
              ))}
              {section.list && section.list.length > 0 && (
                <ul className="mt-4 space-y-2 list-disc pl-5">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <footer className="mt-12 pt-8 border-t border-border text-sm space-y-3">
          <p>
            Questions?{" "}
            <Link href="/contact" className="text-primary story-link">
              Contact our studio
            </Link>{" "}
            or email{" "}
            <a href="mailto:hello@astleyhome.com" className="text-primary story-link">
              hello@astleyhome.com
            </a>
            .
          </p>
          {relatedLinks.length > 0 && (
            <p>
              Related:{" "}
              {relatedLinks.map((link, index) => (
                <span key={link.href}>
                  {index > 0 && " · "}
                  <Link href={link.href} className="text-primary story-link">
                    {link.label}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </footer>
      </article>
    </>
  );
}
