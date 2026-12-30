import type { Metadata } from "next";
import Link from "next/link";
import AnswerSummary from "@/components/AnswerSummary";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { PAGE_SUMMARIES, RESERVATIONS_FAQ } from "@/lib/faq";
import { site, IMG, IMG_SIZE } from "@/lib/site";
import {
  PAGE_BREADCRUMBS,
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Seating & Reservations",
  description:
    "Olde Dominion Tavern seats guests first come, first served. Groups of 9 or more can email for group booking.",
  path: "/reservations",
  image: {
    url: IMG.visit,
    width: 1350,
    height: 980,
    alt: "Pan-seared salmon served over a salad at Olde Dominion Tavern",
  },
});

export default function ReservationsPage() {
  return (
    <main id="main-content">
      <JsonLd data={faqJsonLd(RESERVATIONS_FAQ)} />
      <JsonLd data={breadcrumbJsonLd([...PAGE_BREADCRUMBS.reservations])} />
      <PageHero
        eyebrow="Seating"
        title="Reservations"
        subtitle="Walk-ins welcome. Here's how we seat our guests."
        image={IMG.visit}
        imageAlt="Pan-seared salmon served over a salad at Olde Dominion Tavern"
      />

      <AnswerSummary>{PAGE_SUMMARIES.reservations}</AnswerSummary>

      <section className="mx-auto max-w-[720px] px-6 py-20 text-center md:px-8 md:py-24">
        <Reveal>
          <div className="rule mb-8">
            <span />
          </div>
          <h2 className="font-display text-[clamp(26px,4vw,40px)] font-light leading-tight text-parchment">
            First come, first served
          </h2>
          <p className="mt-6 font-sans text-[18px] font-light leading-relaxed text-parchdim">
            We serve our guests on a first come, first serve basis.
          </p>
          <p className="mt-5 font-sans text-[18px] font-light leading-relaxed text-parchdim">
            Groups of 9 or more please email{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-brass underline decoration-brass/30 underline-offset-4 transition-colors hover:text-brasslt hover:decoration-brasslt"
            >
              {site.email}
            </a>{" "}
            for prompt group booking.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/visit" className="btn btn-solid">
              Find Us
            </Link>
            <Link href="/events" className="btn btn-ghost">
              Groups & Events
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 pb-20 md:px-8 md:pb-24">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RESERVATION_PHOTOS.map((photo, i) => (
            <Reveal key={photo.src} delay={(i % 3) * 70}>
              <div className="aspect-[3/4] overflow-hidden border border-line bg-char2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={IMG_SIZE[photo.src]?.width}
                  height={IMG_SIZE[photo.src]?.height}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <FaqSection items={RESERVATIONS_FAQ} heading="Seating questions" />
    </main>
  );
}

const RESERVATION_PHOTOS: { src: string; alt: string }[] = [
  { src: "/patio-holiday.jpg", alt: "String-lit patio with holiday décor at Olde Dominion Tavern" },
  { src: "/dining-window.jpg", alt: "Dining room table set by the windows" },
  { src: "/fireplace.jpg", alt: "Cozy fireplace and leather seating inside the tavern" },
];
