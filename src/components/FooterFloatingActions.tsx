"use client";

import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

export function FooterFloatingActions() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[calc(3.5rem+env(safe-area-inset-bottom))] md:bottom-6 left-4 md:left-6 z-50 flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_-4px_rgba(37,211,102,0.45)] transition-transform hover:scale-105"
    >
      <WhatsAppIcon className="h-6 w-6 md:h-7 md:w-7" />
    </a>
  );
}
