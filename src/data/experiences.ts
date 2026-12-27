export interface ExperienceItem {
  id: string;
  category: "Water" | "Wellness" | "Nature" | "Family" | "Sport";
  title: string;
  duration: string;
  description: string;
  included: string;
  image: string;
  imageAlt: string;
}

export interface SpaRitual {
  id: string;
  name: string;
  duration: string;
  price: number;
  category: "Body Ritual" | "Ayurvedic Therapy" | "Couples Retreat" | "Facial";
  description: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "infinity-pool",
    category: "Water",
    title: "Lagoon & Infinity Poolside",
    duration: "6:30 AM – 8:00 PM (Sample)",
    description:
      "Drift along palm-lined turquoise waters with shaded cabanas, chilled towels, and poolside mocktail service.",
    included: "Complimentary for staying guests",
    image: "/images/resort-hero.jpg",
    imageAlt: "Fictional sunset infinity pool bordered by swaying palm trees",
  },
  {
    id: "sunrise-walk",
    category: "Nature",
    title: "Guided Sunrise Shoreline Walk",
    duration: "6:00 AM · 45 mins",
    description:
      "Greet soft morning light along calm sandy stretches with our resident naturalist discussing coastal tides and birdlife.",
    included: "Complimentary · Advance RSVP",
    image: "/images/beachfront-dawn.jpg",
    imageAlt: "Fictional calm golden sunrise across shallow coastal waters",
  },
  {
    id: "beach-volleyball",
    category: "Sport",
    title: "Shoreline Court Games & Lawn Sport",
    duration: "Flexible Daytime",
    description:
      "Friendly beach volleyball, lawn badminton, table tennis, and cricket turf sessions arranged for families and corporate groups.",
    included: "Complimentary equipment",
    image: "/images/beach-volley.jpg",
    imageAlt: "Fictional sandy beach volleyball court beside green lawn",
  },
  {
    id: "coastal-cabanas",
    category: "Family",
    title: "Private Palm Cabana Afternoons",
    duration: "Half-Day / Full-Day",
    description:
      "Unwind beneath woven timber shade pavilions with board games, iced botanical infusions, and gentle bay breezes.",
    included: "Included w/ Family Weekend Package",
    image: "/images/beach-cabanas.jpg",
    imageAlt: "Fictional palm-shaded timber beach cabanas on warm sand",
  },
  {
    id: "wellness-pavilion",
    category: "Wellness",
    title: "Dawn Breathwork & Garden Yoga",
    duration: "7:00 AM · 60 mins",
    description:
      "Restorative movement and pranayama conducted inside an open-air pavilion surrounded by fragrant tropical foliage.",
    included: "Complimentary Tuesday–Sunday",
    image: "/images/spa-sanctuary.jpg",
    imageAlt: "Fictional serene botanical spa and wellness sanctuary",
  },
  {
    id: "kayak-explore",
    category: "Water",
    title: "Calm-Water Sunset Paddling",
    duration: "4:30 PM · 60 mins",
    description:
      "Guided flat-water kayak session along sheltered tidal curves accompanied by a certified coastal safety guide.",
    included: "Optional add-on (₹1,800 sample)",
    image: "/images/coastal-palms.jpg",
    imageAlt: "Fictional tropical palm shoreline during pastel dusk",
  },
];

export const SPA_RITUALS: SpaRitual[] = [
  {
    id: "spa-1",
    name: "Coastal Vetiver Deep Restoration",
    duration: "90 min",
    price: 5800,
    category: "Body Ritual",
    description:
      "Warm sesame and vetiver oil therapy using long rhythmic strokes to release travel fatigue and restore calm.",
  },
  {
    id: "spa-2",
    name: "Botanical Sea-Salt Polish & Wrap",
    duration: "75 min",
    price: 4900,
    category: "Body Ritual",
    description:
      "Fine coastal mineral salt blended with crushed sandalwood and aloe vera for luminous, deeply hydrated skin.",
  },
  {
    id: "spa-3",
    name: "Abhyanga & Warm Herbal Poultice",
    duration: "90 min",
    price: 6200,
    category: "Ayurvedic Therapy",
    description:
      "Traditional synchronized oil ritual followed by steamed botanical bundles eased over shoulders and lower back.",
  },
  {
    id: "spa-4",
    name: "Ceyra Couple's Sanctuary Journey",
    duration: "120 min",
    price: 11500,
    category: "Couples Retreat",
    description:
      "Side-by-side floral foot soak, bespoke aromatherapy massage, private steam, and chilled lotus-leaf tea.",
  },
  {
    id: "spa-5",
    name: "Marine Hydration Radiance Facial",
    duration: "60 min",
    price: 4400,
    category: "Facial",
    description:
      "Cooling seaweed and rosewater facial designed to soothe sun-kissed skin and revive natural luminosity.",
  },
];

