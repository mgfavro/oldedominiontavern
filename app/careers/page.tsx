import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import TallyForm from "@/components/TallyForm";
import { IMG } from "@/lib/site";
import { PAGE_BREADCRUMBS, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Join Our Team in Haymarket, VA",
  description:
    "Now hiring at Olde Dominion Tavern in Haymarket, VA. Apply to join our kitchen, bar, and front-of-house team — good people, made-from-scratch food, a great crew.",
  path: "/careers",
  image: {
    url: IMG.careers,
    width: 1170,
    height: 980,
    alt: "Wall of framed dog photos inside Olde Dominion Tavern",
  },
});

export default function CareersPage() {
  return (
    <main id="main-content">
      <JsonLd data={breadcrumbJsonLd([...PAGE_BREADCRUMBS.careers])} />
      <PageHero
        eyebrow="Now Hiring"
        title="Join Our Team"
        subtitle="Good food, good people, and a neighborhood that shows up. Tell us about yourself below."
        image={IMG.careers}
        imageAlt="Wall of framed dog photos inside Olde Dominion Tavern"
      />

      <section className="mx-auto max-w-[760px] px-6 py-20 md:px-8 md:py-24">
        <Reveal>
          <div className="rule mb-8">
            <span />
          </div>
          <h2 className="text-center font-display text-[clamp(26px,4vw,40px)] font-light leading-tight text-parchment">
            We&apos;d love to meet you
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-center font-sans text-[18px] font-light leading-relaxed text-parchdim">
            Whether you&apos;re behind the bar, in the kitchen, or greeting
            guests at the door, we&apos;re always looking for hardworking,
            friendly people. Fill out the application and we&apos;ll be in touch.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 border border-line bg-void/40 p-4 md:p-6">
            <TallyForm
              src="https://tally.so/embed/lbp5KV?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
              title="Join Our Team — Application"
            />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
