import { HOURS, site } from "@/lib/site";

export type FaqItem = {
  question: string;
  answer: string;
};

const hoursList = HOURS.map((h) => `${h.day} ${h.time}`).join("; ");

/** Visit FAQ — answers use only facts already published on the site. */
export const VISIT_FAQ: FaqItem[] = [
  {
    question: "Where is Olde Dominion Tavern?",
    answer: `Olde Dominion Tavern is at ${site.address.line1}, ${site.address.line2}, in Dominion Valley. Call ${site.phone.display} or get directions from the Visit page.`,
  },
  {
    question: "What are the hours?",
    answer: `Olde Dominion Tavern is open ${hoursList}.`,
  },
  {
    question: "Do you take reservations?",
    answer:
      "Olde Dominion Tavern seats guests first come, first served. Walk-ins are welcome.",
  },
  {
    question: "Are walk-ins welcome?",
    answer:
      "Yes. Walk-ins are welcome, and guests are seated first come, first served.",
  },
  {
    question: "How do groups of 9 or more book?",
    answer: `Groups of 9 or more should email ${site.email} for prompt group booking.`,
  },
  {
    question: "Is the patio dog-friendly?",
    answer:
      "Yes. The patio at Olde Dominion Tavern is always dog-friendly.",
  },
  {
    question: "Do you serve weekend brunch?",
    answer:
      "Yes. Weekend brunch is served on Saturday and Sunday. The brunch menu is on the Menus page.",
  },
  {
    question: "How do I order online?",
    answer:
      "Order online for pickup through the Order Online link, which opens the tavern's Toast ordering page.",
  },
  {
    question: "Can I host a private event?",
    answer:
      "Yes. Olde Dominion Tavern has a private party room for birthdays, corporate dinners, showers, holiday parties, and other celebrations. Request to book on the Groups & Events page.",
  },
  {
    question: "What is the Farm Van?",
    answer:
      "The Farm Van is a vintage van parked right outside the tavern. It pours drinks from the bar menu alongside a rotating lineup of local vendors.",
  },
  {
    question: "How do I nominate a Dog of the Month?",
    answer:
      "Nominate your pup on the Dog of the Month page. Submit a photo and their story, and a new winner is announced every month.",
  },
  {
    question: "Are you hiring?",
    answer:
      "Yes. Olde Dominion Tavern is hiring for the kitchen, bar, and front of house. Apply on the Join Our Team page.",
  },
];

export const RESERVATIONS_FAQ: FaqItem[] = [
  {
    question: "Do you take reservations?",
    answer:
      "Olde Dominion Tavern seats guests first come, first served. Walk-ins are welcome.",
  },
  {
    question: "Are walk-ins welcome?",
    answer:
      "Yes. Walk-ins are welcome, and guests are seated first come, first served.",
  },
  {
    question: "How do groups of 9 or more book?",
    answer: `Groups of 9 or more should email ${site.email} for prompt group booking.`,
  },
  {
    question: "Where is Olde Dominion Tavern?",
    answer: `Olde Dominion Tavern is at ${site.address.line1}, ${site.address.line2}.`,
  },
];

export const EVENTS_FAQ: FaqItem[] = [
  {
    question: "Can I host a private event?",
    answer:
      "Yes. Olde Dominion Tavern has a private party room and semi-private options for group celebrations.",
  },
  {
    question: "What kinds of events do you host?",
    answer:
      "The tavern hosts birthdays and milestone celebrations, corporate gatherings and team dinners, holiday parties, rehearsal dinners and showers, and large group dinners and special occasions.",
  },
  {
    question: "How do I request to book a group or event?",
    answer:
      "Use the Request to Book form on the Groups & Events page and tell the team what you are celebrating.",
  },
  {
    question: "How do groups of 9 or more book?",
    answer: `Groups of 9 or more should email ${site.email} for prompt group booking.`,
  },
];

export const PAGE_SUMMARIES = {
  visit: `Olde Dominion Tavern is at ${site.address.line1}, ${site.address.line2}, in Dominion Valley, Haymarket. Walk-ins are welcome and guests are seated first come, first served; call ${site.phone.display} for the tavern.`,
  reservations:
    "Olde Dominion Tavern seats guests first come, first served, and walk-ins are welcome. Groups of 9 or more can email for group booking.",
  menus:
    "Olde Dominion Tavern serves scratch-made American fare in Haymarket, VA, with dinner, weekend brunch, and drink menus. Order online for pickup, or stop in — walk-ins are always welcome.",
  events:
    "Olde Dominion Tavern hosts groups and private events in Haymarket, VA, with a private party room for birthdays, corporate dinners, showers, and holiday parties. Request to book on this page.",
} as const;
