import Link from "next/link";
import { PageHero } from "./PageHero";

export function StubPage({ title, eyebrow, body }: { title: string; eyebrow?: string; body?: string }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} />
      <div className="px-6 lg:px-12 py-20 max-w-3xl mx-auto text-foreground/75 leading-relaxed space-y-6">
        {body ? <p>{body}</p> : (
          <>
            <p>This page is in preparation. In the meantime, our team is on hand to help with any enquiry.</p>
            <p><Link href="/contact" className="text-primary story-link">Contact our studio</Link></p>
          </>
        )}
      </div>
    </>
  );
}