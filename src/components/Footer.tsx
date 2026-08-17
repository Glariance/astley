import Link from "next/link";
import { imgSrc } from "@/lib/img";
import { Instagram, Facebook, Linkedin, Youtube, Mail, MapPin, Phone, Send } from "lucide-react";
import { SITE } from "@/lib/site";
import { CATEGORIES } from "@/lib/catalog";
import footerBg from "@/assets/footer-banner.webp";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { FooterFloatingActions } from "@/components/FooterFloatingActions";
import { FooterScrollToTop } from "@/components/FooterScrollToTop";

const SOCIAL_LINKS = [
  { href: SITE.socials.instagram, label: "Instagram", Icon: Instagram },
  { href: SITE.socials.facebook, label: "Facebook", Icon: Facebook },
  { href: SITE.socials.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: SITE.socials.youtube, label: "YouTube", Icon: Youtube },
] as const;

function FooterSocialLinks() {
  return (
    <div className="flex gap-3 mt-5">
      {SOCIAL_LINKS.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="btn-cta flex h-11 w-11 items-center justify-center rounded-full"
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-ink text-background overflow-hidden pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
        style={{ backgroundImage: `url(${imgSrc(footerBg)})` }}
      />
      <div className="absolute inset-0 bg-ink/80" />

      <div className="relative z-10">
      <div className="px-6 lg:px-12 py-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4 max-w-screen-2xl mx-auto">
        <div>
          <BrandLogo href="/" variant="footer" />
          <p className="mt-4 text-base leading-relaxed text-background/70 max-w-xs">
            Bespoke furniture and interior design from our London atelier. Hand-crafted by master makers, made to last.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-secondary mb-5">Collections</h4>
          <ul className="space-y-2.5 text-lg text-background/75">
            {CATEGORIES.slice(0, 8).map(c => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="hover:text-secondary transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-secondary mb-5">Studio</h4>
          <ul className="space-y-2.5 text-lg text-background/75">
            <li><Link href="/about" className="hover:text-secondary">About Astley</Link></li>
            <li><Link href="/services" className="hover:text-secondary">Interior Design</Link></li>
            <li><Link href="/gallery" className="hover:text-secondary">Project Gallery</Link></li>
            <li><Link href="/blog" className="hover:text-secondary">Journal</Link></li>
            <li><Link href="/contact" className="hover:text-secondary">Contact & Showroom</Link></li>
            <li><Link href="/faq" className="hover:text-secondary">FAQ</Link></li>
            <li><Link href="/showroom" className="hover:text-secondary">Showroom</Link></li>
            <li><Link href="/custom-orders" className="hover:text-secondary">Custom Orders</Link></li>
            <li><Link href="/trade-program" className="hover:text-secondary">Trade Program</Link></li>
            <li><Link href="/care-guide" className="hover:text-secondary">Care Guide</Link></li>
            <li><Link href="/sustainability" className="hover:text-secondary">Sustainability</Link></li>
            <li><Link href="/press" className="hover:text-secondary">Press</Link></li>
            <li><Link href="/careers" className="hover:text-secondary">Careers</Link></li>
            <li><Link href="/reviews" className="hover:text-secondary">Reviews</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.25em] text-secondary mb-5">Visit & Contact</h4>
          <ul className="space-y-3 text-lg text-background/75">
            <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 shrink-0 text-secondary" />{SITE.address}</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 shrink-0 text-secondary" />{SITE.phone}</li>
            <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 shrink-0 text-secondary" />{SITE.email}</li>
          </ul>
          <form className="mt-6" onSubmit={e => e.preventDefault()}>
            <label className="text-xs uppercase tracking-[0.25em] text-secondary">Newsletter</label>
            <div className="mt-3 flex items-center border-b border-background/30 focus-within:border-secondary">
              <input
                type="email"
                required
                placeholder="your@email.com"
                className="flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-background/40"
              />
              <button type="submit" aria-label="Subscribe" className="text-primary hover:text-secondary transition-colors p-2">
                <Send className="h-5 w-5" />
              </button>
            </div>
          </form>
          <FooterSocialLinks />
        </div>
      </div>

      <div className="border-t border-background/10 relative">
        <div className="px-6 lg:px-12 py-6 max-w-screen-2xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between text-base text-background/60 pr-20 md:pr-24">
          <span suppressHydrationWarning>© {new Date().getFullYear()} Astley Home Interiors. All rights reserved.</span>
          <div className="flex flex-wrap gap-5 justify-center md:justify-end">
            <Link href="/privacy" className="hover:text-secondary">Privacy</Link>
            <Link href="/terms" className="hover:text-secondary">Terms</Link>
            <Link href="/cookies" className="hover:text-secondary">Cookies</Link>
            <Link href="/shipping" className="hover:text-secondary">Shipping</Link>
            <Link href="/returns" className="hover:text-secondary">Returns</Link>
            <Link href="/refund" className="hover:text-secondary">Refund</Link>
            <Link href="/warranty" className="hover:text-secondary">Warranty</Link>
            <Link href="/sitemap" className="hover:text-secondary">Sitemap</Link>
          </div>
        </div>
        <div className="absolute right-4 md:right-6 bottom-6">
          <FooterScrollToTop />
        </div>
      </div>
      </div>
      <FooterFloatingActions />
    </footer>
  );
}
