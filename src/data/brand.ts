export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

export const BRAND = {
  name: "Ceyra Bay",
  fullName: "Ceyra Bay Coastal Resort & Spa",
  tagline: "Where the Breeze Slows Time.",
  established: 2018,
  locationLabel: "Covelong Peninsula · Fictional Coastal District",
  address: {
    street: "14 Shoreline Estate, Fictional Cove Road",
    city: "Coastal District",
    postalCode: "000 001",
    country: "India (Demo Address)",
    formatted: "14 Shoreline Estate, Fictional Cove Road, Coastal District – 000 001, India (Demo Address)",
  },
  phoneDisplay: "+91 00000 10000 (Demo)",
  phoneEventsDisplay: "+91 00000 20000 (Demo)",
  email: "concierge@ceyra-bay-demo.invalid",
  eventsEmail: "events@ceyra-bay-demo.invalid",
  socialHandle: "@ceyrabaydemo",
  agency: {
    name: "ZyraForge",
    url: "https://zyraforge.in",
    credit: "Designed & Developed by ZyraForge",
  },
  disclosure:
    "This is a fictional hospitality website developed by ZyraForge for portfolio and demonstration purposes. All resort information, packages, prices and booking functionality are illustrative.",
  pillars: [
    "Private Coastal Sanctuary",
    "Seasonal Coastal Gastronomy",
    "Botanical Spa & Wellness",
    "Simulated Booking & Admin Demo",
  ],
} as const;

export const ROUTES = {
  home: "/",
  about: "/about/",
  rooms: "/rooms/",
  roomDetail: (slug: string) => `/rooms/${slug}/`,
  dining: "/dining/",
  experiences: "/experiences/",
  spa: "/spa/",
  weddings: "/weddings/",
  corporate: "/corporate-events/",
  packages: "/packages/",
  gallery: "/gallery/",
  faq: "/faq/",
  booking: "/booking/",
  contact: "/contact/",
  portfolio: "/portfolio-case-study/",
  admin: "/admin/",
  privacy: "/privacy-policy/",
  terms: "/terms-and-conditions/",
  cancellation: "/cancellation-policy/",
} as const;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: ROUTES.home },
  { label: "About", href: ROUTES.about },
  {
    label: "Stay",
    href: ROUTES.rooms,
    children: [
      { label: "Rooms & Suites", href: ROUTES.rooms, description: "Six coastal room & villa categories" },
      { label: "Packages & Offers", href: ROUTES.packages, description: "Seasonal stays & curated retreats" },
      { label: "Book a Stay (Demo)", href: ROUTES.booking, description: "Interactive date, guest & pricing calculator" },
    ],
  },
  {
    label: "Discover",
    href: ROUTES.experiences,
    children: [
      { label: "Dining & Restaurants", href: ROUTES.dining, description: "Saffron & Salt, Palm Veranda & Tea Deck" },
      { label: "Experiences & Activities", href: ROUTES.experiences, description: "Pools, kayaking, trails & shoreline leisure" },
      { label: "Spa & Wellness", href: ROUTES.spa, description: "Botanical rituals & coastal pavilion therapy" },
    ],
  },
  {
    label: "Gather",
    href: ROUTES.weddings,
    children: [
      { label: "Weddings & Celebrations", href: ROUTES.weddings, description: "Oceanfront pavilions & garden receptions" },
      { label: "Corporate Events", href: ROUTES.corporate, description: "Executive offsites & team-building retreats" },
    ],
  },
  { label: "Gallery", href: ROUTES.gallery },
  { label: "Case Study", href: ROUTES.portfolio },
  { label: "Contact", href: ROUTES.contact },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildAbsoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

