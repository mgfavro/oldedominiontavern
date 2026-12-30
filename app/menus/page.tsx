import type { Metadata } from "next";
import AnswerSummary from "@/components/AnswerSummary";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { PAGE_SUMMARIES } from "@/lib/faq";
import { site, IMG } from "@/lib/site";
import { PAGE_BREADCRUMBS, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Dinner, Brunch & Drink Menus",
  description:
    "Scratch-made American fare in Haymarket, VA. View our All Day, Brunch, and Drink menus.",
  path: "/menus",
  image: {
    url: IMG.menus,
    width: 1024,
    height: 682,
    alt: "Brunch table with pancakes, Benedict, and chicken and waffles",
  },
});

const MENUS: { title: string; note: string; href: string }[] = [
  { title: "Dinner Menu", note: "Starters, entrées, handhelds & more", href: "/all-day-menu.pdf" },
  { title: "Brunch Menu", note: "Served on weekends", href: "/brunch-menu.pdf" },
  { title: "Drink Menu", note: "Cocktails, beer, wine & spirits", href: "/drink-menu.pdf" },
];

export default function MenusPage() {
  return (
    <main id="main-content">
      <JsonLd data={breadcrumbJsonLd([...PAGE_BREADCRUMBS.menus])} />
      <PageHero
        eyebrow="From the Kitchen"
        title="Our Menus"
        subtitle="Made from scratch, served without fuss. Tap a menu below to view it."
        image={IMG.menus}
        imageAlt="Brunch table with pancakes, Benedict, and chicken and waffles"
      />

      <AnswerSummary>{PAGE_SUMMARIES.menus}</AnswerSummary>

      <section className="mx-auto max-w-[1000px] px-6 py-20 md:px-8 md:py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {MENUS.map((menu, i) => (
            <Reveal key={menu.title} delay={i * 80}>
              <a
                href={menu.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col items-center justify-center border border-line bg-char2 px-6 py-14 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-brass hover:bg-char hover:shadow-[0_16px_36px_rgba(25,25,23,0.16)]"
              >
                <span className="label">View Menu</span>
                <h2 className="mt-4 whitespace-nowrap font-display text-[clamp(20px,2.4vw,28px)] font-light leading-tight text-parchment">
                  {menu.title}
                </h2>
                <p className="mt-3 font-sans text-[14px] font-light text-parchdim">
                  {menu.note}
                </p>
                <span className="mt-7 inline-flex items-center gap-2 font-sans text-[12px] font-semibold uppercase tracking-[0.16em] text-brass transition-colors group-hover:text-brasslt">
                  Open PDF
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 border-t border-line pt-12 text-center">
          <p className="font-sans text-[15px] font-light text-parchdim">
            Ready to eat? Order online for pickup, or stop in — walk-ins are
            always welcome.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a
              href={site.ext.toast}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              Order Online
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
