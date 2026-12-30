import type { Metadata } from "next";
import type { FaqItem } from "@/lib/faq";
import { HOURS, site } from "@/lib/site";

/** Canonical production origin. Apex oldedominiontavern.com redirects here. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.oldedominiontavern.com";

export const DEFAULT_TITLE =
  "Olde Dominion Tavern | American Restaurant & Bar in Haymarket, VA";

export const DEFAULT_DESCRIPTION =
  "Haymarket's neighborhood tavern in Dominion Valley — a made-from-scratch American kitchen. Burgers, steaks, seafood, weekend brunch, and a dog-friendly patio. Walk-ins welcome, order online, or host your event.";

export const DEFAULT_OG_IMAGE = {
  url: "/odt.png",
  width: 1350,
  height: 980,
  alt: "Olde Dominion Tavern storefront in Haymarket, Virginia",
} as const;

type OgImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: OgImage;
  /** Use the full title string without the layout template suffix. */
  absoluteTitle?: boolean;
};

/** Shared title, description, canonical, Open Graph, and Twitter tags. */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      type: "website",
      siteName: site.name,
      locale: "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image.url],
    },
  };
}

function to24Hour(label: string): string {
  const match = label.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return label.trim();
  let hour = Number(match[1]);
  const minute = match[2];
  const period = match[3].toUpperCase();
  if (period === "AM") {
    if (hour === 12) hour = 0;
  } else if (hour !== 12) {
    hour += 12;
  }
  return `${hour.toString().padStart(2, "0")}:${minute}`;
}

function openingHoursSpecification() {
  return HOURS.map(({ day, time }) => {
    const [opens, closes] = time.split("–").map((part) => part.trim());
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: day,
      opens: to24Hour(opens),
      closes: to24Hour(closes),
    };
  });
}

/** Restaurant + website JSON-LD built only from facts already published on the site. */
export function siteJsonLd() {
  const restaurantId = `${SITE_URL}/#restaurant`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: site.name,
        description: DEFAULT_DESCRIPTION,
        publisher: { "@id": restaurantId },
        inLanguage: "en-US",
      },
      {
        "@type": ["Restaurant", "BarOrPub"],
        "@id": restaurantId,
        name: site.name,
        url: SITE_URL,
        image: [
          `${SITE_URL}/odt.png`,
          `${SITE_URL}/photo-wall.jpeg`,
          `${SITE_URL}/buttersteak.jpg`,
        ],
        description: DEFAULT_DESCRIPTION,
        email: site.email,
        telephone: site.phone.href.replace("tel:", ""),
        servesCuisine: "American",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.line1,
          addressLocality: "Haymarket",
          addressRegion: "VA",
          postalCode: "20169",
          addressCountry: "US",
        },
        hasMap: site.mapUrl,
        openingHoursSpecification: openingHoursSpecification(),
        acceptsReservations: false,
        petsAllowed: true,
        hasMenu: `${SITE_URL}/menus`,
        menu: `${SITE_URL}/menus`,
        sameAs: [site.social.instagram, site.social.facebook],
        potentialAction: {
          "@type": "OrderAction",
          target: site.ext.toast,
        },
      },
    ],
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(
  crumbs: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.path === "/" ? SITE_URL : `${SITE_URL}${crumb.path}`,
    })),
  };
}

export const PAGE_BREADCRUMBS = {
  visit: [
    { name: "Home", path: "/" },
    { name: "Visit", path: "/visit" },
  ],
  reservations: [
    { name: "Home", path: "/" },
    { name: "Reservations", path: "/reservations" },
  ],
  menus: [
    { name: "Home", path: "/" },
    { name: "Menus", path: "/menus" },
  ],
  events: [
    { name: "Home", path: "/" },
    { name: "Groups & Events", path: "/events" },
  ],
  gallery: [
    { name: "Home", path: "/" },
    { name: "Gallery", path: "/gallery" },
  ],
  farmVan: [
    { name: "Home", path: "/" },
    { name: "Farm Van", path: "/farm-van" },
  ],
  dogOfTheMonth: [
    { name: "Home", path: "/" },
    { name: "Dog of the Month", path: "/dog-of-the-month" },
  ],
  careers: [
    { name: "Home", path: "/" },
    { name: "Join Our Team", path: "/careers" },
  ],
  newsletter: [
    { name: "Home", path: "/" },
    { name: "Weekly Newsletter", path: "/newsletter" },
  ],
} as const;
