/** Olde Dominion Tavern — site-wide config. One place to edit links & info. */

export const site = {
  name: "Olde Dominion Tavern",
  tagline: "American Restaurant & Bar · Haymarket, VA",
  email: "connect@oldedominiontavern.com",
  phone: { display: "(703) 754-1167", href: "tel:+17037541167" },
  address: { line1: "5351 Merchants View Sq", line2: "Haymarket, VA 20169" },
  mapUrl:
    "https://maps.google.com/?q=5351+Merchants+View+Sq,+Haymarket,+VA+20169",
  mapEmbed:
    "https://www.google.com/maps?q=5351+Merchants+View+Sq,+Haymarket,+VA+20169&output=embed",
  social: {
    instagram: "https://www.instagram.com/oldedominiontavern",
    facebook: "https://www.facebook.com/oldedominiontavern",
  },
  ext: {
    toast: "https://order.toasttab.com/online/olde-dominion-tavern",
  },
} as const;

/** Primary navigation (rendered in the header). Some items link out. */
export const nav: { label: string; href: string; external?: boolean }[] = [
  { label: "Reservations", href: "/reservations" },
  { label: "Menus", href: "/menus" },
  { label: "Order Online", href: site.ext.toast, external: true },
  { label: "Groups & Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Farm Van", href: "/farm-van" },
  { label: "Dog of the Month", href: "/dog-of-the-month" },
  { label: "Join Our Team", href: "/careers" },
  { label: "Weekly Newsletter", href: "/newsletter" },
];

/** Brand marks (in /public). White wordmark for the dark nav/footer. */
export const LOGO = {
  white: "/logo-white.png",
  emblem: "/odt.png",
} as const;

/** Hero / feature imagery — local files in /public. */
export const IMG = {
  hero: "/odt.png",
  menus: "/brunch-table.jpg",
  events: "/buttersteak.jpg",
  farmvan: "/farmvan.jpeg",
  gallery: "/frenchonion.jpg",
  visit: "/salmon.jpg",
  dogOfMonth: "/photo-wall.jpeg",
  careers: "/photo-wall.jpeg",
  newsletter: "/photo-wall.jpeg",
} as const;

/** Intrinsic pixel sizes for local images, used for width/height attributes. */
export const IMG_SIZE: Record<string, { width: number; height: number }> = {
  "/odt.png": { width: 1350, height: 980 },
  "/logo-white.png": { width: 295, height: 134 },
  "/brunch-table.jpg": { width: 1024, height: 682 },
  "/brunch-spread.jpg": { width: 1024, height: 682 },
  "/buttersteak.jpg": { width: 1169, height: 980 },
  "/farmvan.jpeg": { width: 676, height: 695 },
  "/frenchonion.jpg": { width: 1350, height: 980 },
  "/salmon.jpg": { width: 1350, height: 980 },
  "/photo-wall.jpeg": { width: 1170, height: 980 },
  "/steak.jpg": { width: 1350, height: 980 },
  "/burger.jpg": { width: 1350, height: 980 },
  "/wings.jpg": { width: 1177, height: 980 },
  "/chickensandwich.jpg": { width: 720, height: 480 },
  "/rangoons.jpg": { width: 1350, height: 980 },
  "/chickenandmac.jpg": { width: 1350, height: 980 },
  "/slaw-burger.jpg": { width: 1350, height: 980 },
  "/eggsbenedict.jpg": { width: 1350, height: 980 },
  "/burger2.jpg": { width: 441, height: 588 },
  "/crab-cakes.jpg": { width: 441, height: 588 },
  "/eggsbenedict2.jpg": { width: 441, height: 588 },
  "/ode-to-kentucky.jpg": { width: 1024, height: 682 },
  "/french-toast.jpg": { width: 1024, height: 682 },
  "/patio-holiday.jpg": { width: 768, height: 1024 },
  "/dining-window.jpg": { width: 768, height: 1024 },
  "/fireplace.jpg": { width: 768, height: 1024 },
};

/** Gallery grid photos (in /public). */
export const GALLERY: { src: string; alt: string }[] = [
  { src: "/steak.jpg", alt: "Sliced steak with mixed greens, Brussels sprouts, tomatoes, and blue cheese" },
  { src: "/burger.jpg", alt: "Cheeseburger with bacon, lettuce, and fries" },
  { src: "/frenchonion.jpg", alt: "French onion soup topped with melted cheese and herbs" },
  { src: "/salmon.jpg", alt: "Pan-seared salmon served over a salad with pickled onions and cheese" },
  { src: "/wings.jpg", alt: "Glazed chicken wings with carrot sticks and dipping sauce" },
  { src: "/buttersteak.jpg", alt: "Seared steak topped with herb butter" },
  { src: "/chickensandwich.jpg", alt: "Crispy chicken sandwich with slaw, pickle, and fries" },
  { src: "/rangoons.jpg", alt: "Sliced fried rolls with creamy and dark dipping sauces" },
  { src: "/chickenandmac.jpg", alt: "Fried chicken tenders with macaroni and cheese and dipping sauces" },
  { src: "/slaw-burger.jpg", alt: "Pulled pork sandwich with coleslaw and fried onions, served with fries" },
  { src: "/eggsbenedict.jpg", alt: "Eggs Benedict with hollandaise, potatoes, and fruit salad" },
  { src: "/photo-wall.jpeg", alt: "Wall of framed dog photos inside Olde Dominion Tavern" },
  { src: "/burger2.jpg", alt: "Cheeseburger with lettuce and curly fries" },
  { src: "/crab-cakes.jpg", alt: "Crab cake with asparagus, fries, and herb sauce" },
  { src: "/eggsbenedict2.jpg", alt: "Eggs Benedict with shredded meat, hollandaise, and roasted potatoes" },
  { src: "/brunch-spread.jpg", alt: "Weekend brunch spread with pancakes, Benedict, and French toast" },
  { src: "/ode-to-kentucky.jpg", alt: "Ode to Kentucky mural in the dining room" },
  { src: "/brunch-table.jpg", alt: "Brunch table with pancakes, Benedict, and chicken and waffles" },
  { src: "/french-toast.jpg", alt: "French toast topped with fresh berries" },
];

/** Hours — PLACEHOLDER. Replace with the real schedule. */
export const HOURS: { day: string; time: string }[] = [
  { day: "Monday", time: "11:00 AM – 10:00 PM" },
  { day: "Tuesday", time: "11:00 AM – 10:00 PM" },
  { day: "Wednesday", time: "11:00 AM – 10:00 PM" },
  { day: "Thursday", time: "11:00 AM – 10:00 PM" },
  { day: "Friday", time: "11:00 AM – 1:00 AM" },
  { day: "Saturday", time: "10:00 AM – 1:00 AM" },
  { day: "Sunday", time: "10:00 AM – 9:00 PM" },
];

/** Scrolling marquee words on the home page. */
export const MARQUEE = [
  "Burgers & Steaks",
  "Fresh Seafood",
  "Weekend Brunch",
  "Happy Hour",
  "Craft Bar",
  "Dog-Friendly Patio",
  "Private Party Room",
];

/** Home page food categories. */
export const FOOD_CATEGORIES = [
  {
    name: "Burgers & Handhelds",
    copy: "Smashed, stacked, and made to order — the neighborhood standby, done properly.",
  },
  {
    name: "Steaks & Chops",
    copy: "Date night done right: properly seared cuts and a wine list poured to match.",
  },
  {
    name: "Fresh Seafood",
    copy: "Coastal plates and elevated bar fare, brought inland to Haymarket and cooked to order.",
  },
  {
    name: "Weekend Brunch",
    copy: "Saturday and Sunday, the good stuff — plates and drinks for the whole table, between the games.",
  },
];

/** Event types for the Events page. */
export const EVENT_TYPES = [
  "Birthdays & milestone celebrations",
  "Corporate gatherings & team dinners",
  "Holiday parties",
  "Rehearsal dinners & showers",
  "Large group dinners & special occasions",
];

/**
 * Menu sections — PLACEHOLDER content. Swap in the real menu, or link out to a
 * hosted PDF. Prices are illustrative.
 */
export const MENU_SECTIONS: {
  title: string;
  note?: string;
  items: { name: string; desc: string; price: string }[];
}[] = [
  {
    title: "To Start",
    items: [
      { name: "Tavern Pretzel", desc: "Warm soft pretzel, beer cheese, whole-grain mustard.", price: "$12" },
      { name: "Crispy Brussels", desc: "Charred sprouts, bacon, balsamic glaze.", price: "$11" },
      { name: "Wings", desc: "Buffalo, dry rub, or Carolina gold. Celery, ranch, blue cheese.", price: "$15" },
    ],
  },
  {
    title: "Handhelds",
    items: [
      { name: "Tavern Burger", desc: "Two smashed patties, American, house sauce, brioche.", price: "$17" },
      { name: "Nashville Hot Chicken", desc: "Crispy thigh, pickles, hot honey, brioche.", price: "$16" },
      { name: "French Dip", desc: "Shaved prime rib, provolone, rosemary jus.", price: "$18" },
    ],
  },
  {
    title: "The Kitchen",
    items: [
      { name: "NY Strip", desc: "12 oz, herb butter, choice of two sides.", price: "$36" },
      { name: "Pan-Seared Salmon", desc: "Seasonal vegetables, lemon-caper butter.", price: "$27" },
      { name: "Shrimp & Grits", desc: "Stone-ground grits, andouille, cajun cream.", price: "$24" },
    ],
  },
];
