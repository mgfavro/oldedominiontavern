import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import NewsletterForm from "@/components/NewsletterForm";
import { IMG } from "@/lib/site";
import { PAGE_BREADCRUMBS, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Weekly Newsletter",
  description:
    "Sign up for the Olde Dominion Tavern weekly newsletter in Haymarket, VA — get a $10 gift card, plus specials, events, and what's new at the tavern, sent straight to your inbox.",
  path: "/newsletter",
  image: {
    url: IMG.newsletter,
    width: 1170,
    height: 980,
    alt: "Wall of framed dog photos inside Olde Dominion Tavern",
  },
});

export default function NewsletterPage() {
  return (
    <main id="main-content">
      <JsonLd data={breadcrumbJsonLd([...PAGE_BREADCRUMBS.newsletter])} />
      <PageHero
        eyebrow="Stay in Touch"
        title="Weekly Newsletter"
        subtitle="$10 gift card for signing up, plus first look at specials and upcoming events — straight to your inbox!"
        image={IMG.newsletter}
        imageAlt="Wall of framed dog photos inside Olde Dominion Tavern"
      />

      <section className="mx-auto max-w-[760px] px-6 py-20 md:px-8 md:py-24">
        <Reveal>
          <div className="rule mb-8">
            <span />
          </div>
          <h2 className="text-center font-display text-[clamp(26px,4vw,40px)] font-light leading-tight text-parchment">
            Get the latest from the tavern
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-center font-sans text-[18px] font-light leading-relaxed text-parchdim">
            Sign up and we&apos;ll send you a{" "}
            <span className="font-medium text-parchment">$10 gift card</span> —
            plus a first look at new menu items, weekend specials, live events,
            and neighborhood news. Fill in your name, email, and birthday below
            and we&apos;ll keep you in the loop.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12">
            <NewsletterForm />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
