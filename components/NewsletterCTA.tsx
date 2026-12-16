"use client";

import { usePathname } from "next/navigation";
import NewsletterForm from "@/components/NewsletterForm";

/**
 * Site-wide newsletter sign-up. Rendered in the root layout (above the footer)
 * so the inline form appears at the bottom of every page — except the dedicated
 * /newsletter page, which already hosts the full form.
 */
export default function NewsletterCTA() {
  const pathname = usePathname();
  if (pathname === "/newsletter") return null;

  return (
    <section className="border-t border-line bg-char">
      <div className="mx-auto max-w-[760px] px-6 py-16 text-center md:px-8 md:py-20">
        <div className="rule mb-8">
          <span />
        </div>
        <h2 className="font-display text-[clamp(24px,3.5vw,38px)] font-light leading-tight text-parchment">
          Weekly Newsletter
        </h2>
        <p className="mx-auto mt-6 max-w-xl font-sans text-[18px] font-light leading-relaxed text-parchdim">
          $10 gift card for signing up, first look at specials and upcoming
          events — straight to your inbox!
        </p>
        <div className="mt-10 text-left">
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
