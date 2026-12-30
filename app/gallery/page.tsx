import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import { IMG, GALLERY } from "@/lib/site";
import { PAGE_BREADCRUMBS, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Photo Gallery",
  description:
    "A look inside Olde Dominion Tavern — the dining room, the bar, the patio, and the plates.",
  path: "/gallery",
  image: {
    url: IMG.gallery,
    width: 1350,
    height: 980,
    alt: "French onion soup topped with melted cheese at Olde Dominion Tavern",
  },
});

export default function GalleryPage() {
  return (
    <main id="main-content">
      <JsonLd data={breadcrumbJsonLd([...PAGE_BREADCRUMBS.gallery])} />
      <PageHero
        eyebrow="A Look Inside"
        title="Gallery"
        subtitle="The room, the bar, the patio, the plates."
        image={IMG.gallery}
        imageAlt="French onion soup topped with melted cheese at Olde Dominion Tavern"
      />

      <section className="mx-auto max-w-[1240px] px-6 py-20 md:px-8 md:py-24">
        <GalleryGrid photos={GALLERY} />
      </section>
    </main>
  );
}
