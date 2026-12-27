export interface ResortPackage {
  id: string;
  name: string;
  badge: string;
  recommendedFor: string;
  nights: number;
  priceModifierPerStay: number;
  perNightSavingsPct: number;
  summary: string;
  inclusions: string[];
  excluded: string;
}

export const PACKAGES: ResortPackage[] = [
  {
    id: "coastal-escape",
    name: "Coastal Escape (Room & Breakfast)",
    badge: "Flexible",
    recommendedFor: "Couples & Solo Travellers",
    nights: 1,
    priceModifierPerStay: 0,
    perNightSavingsPct: 0,
    summary:
      "Our signature bed-and-breakfast stay with full access to lagoon pools, shoreline walks, and garden yoga.",
    inclusions: [
      "Daily breakfast at The Palm Veranda",
      "Poolside, beach cabana & lawn access",
      "Sunrise guided shoreline walk",
      "Complimentary high-speed Wi-Fi",
    ],
    excluded: "Transfers, spa treatments & dinner billed separately",
  },
  {
    id: "family-weekend",
    name: "Family Shoreline Retreat",
    badge: "Most Popular",
    recommendedFor: "Families & Multi-Gen Groups",
    nights: 2,
    priceModifierPerStay: 3200,
    perNightSavingsPct: 10,
    summary:
      "Two relaxed coastal days crafted around shared lunches, children's discovery kits, and reserved palm cabanas.",
    inclusions: [
      "10% seasonal savings on nightly suite rate",
      "Breakfast & one family coastal lunch included",
      "Reserved half-day palm beach cabana",
      "Children's coastal craft & games kit",
    ],
    excluded: "Spa therapies & airport transfers optional",
  },
  {
    id: "wellness-immersion",
    name: "Botanical Wellness Immersion",
    badge: "Restorative",
    recommendedFor: "Wellness Seekers",
    nights: 2,
    priceModifierPerStay: 6800,
    perNightSavingsPct: 12,
    summary:
      "Unplug completely with tailored spa rituals, nourishing coastal dining, and daily private breathwork.",
    inclusions: [
      "12% savings on nightly suite or villa rate",
      "One 90-minute Vetiver Restoration ritual per guest",
      "Daily wellness breakfast & evening herbal tea",
      "Guided dawn breathwork & sunset stretching",
    ],
    excluded: "Additional salon services optional",
  },
  {
    id: "executive-offsite",
    name: "Executive Offsite Pass",
    badge: "Corporate",
    recommendedFor: "Teams of 12 – 80",
    nights: 1,
    priceModifierPerStay: 4500,
    perNightSavingsPct: 15,
    summary:
      "Combine focused Atelier Boardroom sessions with refreshing coastal meals, lawn sport, and zero city clutter.",
    inclusions: [
      "15% group rate discount (sample simulation)",
      "Full-day boardroom AV, coffee & working lunch",
      "Evening team lawn games & sunset refreshments",
      "Dedicated demo event coordinator",
    ],
    excluded: "Custom stage fabrication & transport quoted separately",
  },
];

export interface BookingAddon {
  id: string;
  name: string;
  description: string;
  price: number;
  billing: "per_stay" | "per_guest";
}

export const BOOKING_ADDONS: BookingAddon[] = [
  {
    id: "addon-transfer",
    name: "Private Airport Chauffeur",
    description: "One-way sedan transfer with chilled towels and coastal refreshment.",
    price: 3200,
    billing: "per_stay",
  },
  {
    id: "addon-cabana-dinner",
    name: "Candlelit Cabana Dinner",
    description: "Four-course chef's coastal menu served privately overlooking the palms.",
    price: 6500,
    billing: "per_stay",
  },
  {
    id: "addon-spa",
    name: "Botanical Spa Ritual (90 min)",
    description: "Warm vetiver & sesame deep restoration therapy at the Wellness Pavilion.",
    price: 5800,
    billing: "per_guest",
  },
  {
    id: "addon-kayak",
    name: "Guided Sunset Kayaking",
    description: "60-minute flat-water paddle along calm coastal coves.",
    price: 1800,
    billing: "per_guest",
  },
];

