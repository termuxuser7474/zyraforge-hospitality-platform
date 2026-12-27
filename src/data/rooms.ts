export interface RoomType {
  slug: string;
  name: string;
  category: "Suite" | "Villa" | "Family Residence";
  sizeSqFt: number;
  maxAdults: number;
  maxChildren: number;
  bedType: string;
  view: string;
  nightlyRate: number;
  totalUnits: number;
  availableUnitsSample: number;
  shortDescription: string;
  description: string;
  amenities: string[];
  highlights: string[];
  image: string;
  gallery: string[];
  imageAlt: string;
}

export const ROOMS: RoomType[] = [
  {
    slug: "garden-courtyard-suite",
    name: "Garden Courtyard Suite",
    category: "Suite",
    sizeSqFt: 540,
    maxAdults: 2,
    maxChildren: 1,
    bedType: "King Canopy Bed",
    view: "Frangipani Gardens",
    nightlyRate: 9500,
    totalUnits: 12,
    availableUnitsSample: 5,
    shortDescription:
      "Warm limestone floors, linen drapery, and a shaded private veranda opening directly into quiet botanical gardens.",
    description:
      "Thoughtfully positioned along the quiet eastern grove, the Garden Courtyard Suite balances classic coastal craft with uncluttered calm. Hand-finished timber wardrobes, soft indirect lighting, and a generous stone bath invite unhurried mornings steps away from the main pool.",
    amenities: [
      "Private shaded garden veranda",
      "Rain shower & soaking tub",
      "Artisanal coastal tea & espresso bar",
      "Complimentary high-speed Wi-Fi",
      "Climate control & ceiling fan",
      "24-hour in-suite dining (demo)",
    ],
    highlights: ["540 sq ft", "King canopy bed", "Breakfast included"],
    image: "/images/suite-garden.jpg",
    gallery: ["/images/suite-garden.jpg", "/images/villa-lounge.jpg", "/images/resort-lagoon.jpg"],
    imageAlt: "Fictional Garden Courtyard Suite featuring timber wardrobes and canopy bed",
  },
  {
    slug: "ocean-breeze-suite",
    name: "Ocean Breeze Suite",
    category: "Suite",
    sizeSqFt: 680,
    maxAdults: 2,
    maxChildren: 2,
    bedType: "King Bed + Daybed",
    view: "Panoramic Sea Horizon",
    nightlyRate: 13200,
    totalUnits: 10,
    availableUnitsSample: 4,
    shortDescription:
      "Elevated suite framing morning tides, complete with a lounge alcove and breezy teak balcony overlooking the palms.",
    description:
      "Designed to capture the afternoon coastal breeze, the Ocean Breeze Suite features expansive French shutters, a cushioned reading daybed, and unobstructed horizon vistas. Ideal for couples or small families seeking extra living space near the shoreline.",
    amenities: [
      "Elevated sea-facing balcony",
      "Separate sitting lounge with daybed",
      "Double vanity stone bathroom",
      "Bluetooth sound system",
      "Evening turndown service",
      "Priority dining terrace reservation",
    ],
    highlights: ["680 sq ft", "Sea-view balcony", "Breakfast included"],
    image: "/images/suite-ocean.jpg",
    gallery: ["/images/suite-ocean.jpg", "/images/beach-sunset.jpg", "/images/villa-lounge.jpg"],
    imageAlt: "Fictional Ocean Breeze Suite with airy white canopy bed and natural light",
  },
  {
    slug: "horizon-plunge-pool-villa",
    name: "Horizon Plunge Pool Villa",
    category: "Villa",
    sizeSqFt: 1050,
    maxAdults: 3,
    maxChildren: 1,
    bedType: "King Poster Bed",
    view: "Private Courtyard & Coast",
    nightlyRate: 21500,
    totalUnits: 6,
    availableUnitsSample: 2,
    shortDescription:
      "Standalone coastal sanctuary featuring a private temperature-balanced plunge pool, sun deck, and outdoor shower.",
    description:
      "Set back from the main walkway behind flowering hedges, the Horizon Plunge Pool Villa delivers seamless indoor-outdoor privacy. Slide open the glass doors each morning to your private timber deck and plunge pool, with dedicated butler-style concierge assistance.",
    amenities: [
      "Private 18 ft plunge pool & deck",
      "Outdoor garden rain shower",
      "Dedicated villa host (demo)",
      "Curated mini-bar (non-alcoholic options)",
      "Complimentary sunset refreshment ritual",
      "Late checkout subject to demo availability",
    ],
    highlights: ["1,050 sq ft", "Private plunge pool", "Villa host"],
    image: "/images/infinity-pool.jpg",
    gallery: ["/images/infinity-pool.jpg", "/images/suite-ocean.jpg", "/images/resort-lagoon.jpg"],
    imageAlt: "Fictional Horizon Plunge Pool Villa with thatched roof and pool bridge",
  },
  {
    slug: "sanctuary-lagoon-suite",
    name: "Sanctuary Lagoon Suite",
    category: "Suite",
    sizeSqFt: 760,
    maxAdults: 3,
    maxChildren: 1,
    bedType: "King Bed + Sofa Lounge",
    view: "Reflective Lagoon Pool",
    nightlyRate: 15800,
    totalUnits: 8,
    availableUnitsSample: 3,
    shortDescription:
      "Light-filled arched residence opening toward calm lagoon waters with handcrafted cane seating and warm ivory walls.",
    description:
      "Inspired by classic tropical veranda architecture, the Sanctuary Lagoon Suite pairs soaring ceilings and louvered glass doors with serene water reflections. Wake to soft turquoise ripples right outside your living room terrace.",
    amenities: [
      "Direct lagoon-facing terrace",
      "Handcrafted cane living lounge",
      "Deep freestanding soaking tub",
      "Pillow menu & organic cotton linens",
      "Daily fruit & botanical infusion",
      "Complimentary bicycle access",
    ],
    highlights: ["760 sq ft", "Lagoon terrace", "Freestanding tub"],
    image: "/images/villa-lounge.jpg",
    gallery: ["/images/villa-lounge.jpg", "/images/resort-lagoon.jpg", "/images/suite-garden.jpg"],
    imageAlt: "Fictional Sanctuary Lagoon Suite living lounge with arched doors and cane seating",
  },
  {
    slug: "coastal-family-pavilion",
    name: "Coastal Family Pavilion",
    category: "Family Residence",
    sizeSqFt: 1280,
    maxAdults: 4,
    maxChildren: 3,
    bedType: "Two Interconnected King Rooms",
    view: "Palm Lawn & Shoreline",
    nightlyRate: 24900,
    totalUnits: 5,
    availableUnitsSample: 2,
    shortDescription:
      "Generous two-bedroom pavilion with a shared dining veranda created for multi-generational holidays and family reunions.",
    description:
      "Keep everyone together without compromising quiet corners. Two private en-suite bedrooms converge onto a shaded central veranda outfitted for board games, family breakfasts, and relaxed coastal afternoons.",
    amenities: [
      "Two private en-suite king bedrooms",
      "Central shared lounge & dining veranda",
      "Children's welcome activity kit",
      "Twin rain-shower bathrooms",
      "Lawn-edge seating for 6 guests",
      "Priority family cabana booking",
    ],
    highlights: ["1,280 sq ft", "2 bedrooms", "Sleeps up to 7"],
    image: "/images/resort-lagoon.jpg",
    gallery: ["/images/resort-lagoon.jpg", "/images/suite-garden.jpg", "/images/villa-lounge.jpg"],
    imageAlt: "Fictional Coastal Family Pavilion overlooking turquoise resort waters",
  },
  {
    slug: "royal-palm-beach-residence",
    name: "Royal Palm Beach Residence",
    category: "Villa",
    sizeSqFt: 1950,
    maxAdults: 6,
    maxChildren: 2,
    bedType: "Three Bedrooms + Living Hall",
    view: "Direct Beachfront Horizon",
    nightlyRate: 38500,
    totalUnits: 2,
    availableUnitsSample: 1,
    shortDescription:
      "Our flagship three-bedroom coastal estate featuring private lawn access, dining salon, and dedicated host team.",
    description:
      "Reserved for milestone family celebrations, executive retreats, and unforgettable extended stays. The Royal Palm Beach Residence pairs museum-calm architectural proportions with sweeping views of the bay and effortless private dining.",
    amenities: [
      "Three en-suite bedrooms & dining salon",
      "Private beachfront lawn terrace",
      "Dedicated chef-on-call demo experience",
      "Two private outdoor lounging decks",
      "Airport chauffeur transfer included",
      "Private sunset tea setup",
    ],
    highlights: ["1,950 sq ft", "3 bedrooms", "Direct beach lawn"],
    image: "/images/resort-hero.jpg",
    gallery: ["/images/resort-hero.jpg", "/images/infinity-pool.jpg", "/images/suite-ocean.jpg"],
    imageAlt: "Fictional Royal Palm Beach Residence infinity pool framed by sunset palms",
  },
];

export function getRoomBySlug(slug: string): RoomType | undefined {
  return ROOMS.find((room) => room.slug === slug);
}

