export interface EventVenue {
  id: string;
  name: string;
  type: "Wedding" | "Corporate" | "Both";
  capacitySeated: number;
  capacityReception: number;
  areaSqFt: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
}

export const EVENT_VENUES: EventVenue[] = [
  {
    id: "bayview-conservatory",
    name: "Bayview Conservatory",
    type: "Both",
    capacitySeated: 280,
    capacityReception: 420,
    areaSqFt: "6,400 sq ft",
    description:
      "Stone walls, vaulted timber rafters, and generous natural light creating an editorial setting for ceremonies, receptions, and keynote summits.",
    features: ["Climate-controlled salon", "Custom acoustic rigging", "Bridal / green room suite", "Dedicated culinary prep kitchen"],
    image: "/images/wedding-hall.jpg",
    imageAlt: "Fictional Bayview Conservatory banquet tables under warm string lights",
  },
  {
    id: "grand-salon",
    name: "The Grand Meridian Hall",
    type: "Both",
    capacitySeated: 480,
    capacityReception: 700,
    areaSqFt: "10,200 sq ft",
    description:
      "Chandelier-lit formal hall tailored for black-tie wedding banquets, gala dinners, product unveils, and annual corporate assemblies.",
    features: ["Pillar-free central span", "Attached dining foyer", "High-lumen projection ready", "Valet arrival porch"],
    image: "/images/banquet-grand.jpg",
    imageAlt: "Fictional Grand Meridian Hall interior with chandeliers",
  },
  {
    id: "palm-lawn",
    name: "Palm Horizon Lawn",
    type: "Wedding",
    capacitySeated: 650,
    capacityReception: 1200,
    areaSqFt: "24,000 sq ft",
    description:
      "Sweeping coastal turf bordered by tall coconut palms — ideal for sunset vows, open-air sangeet nights, and lantern-lit family feasts.",
    features: ["Ocean-breeze backdrop", "Integrated power distribution", "Ambient perimeter lighting", "Adjacent indoor wet-weather backup"],
    image: "/images/beach-sunset.jpg",
    imageAlt: "Fictional Palm Horizon Lawn facing sunset waters",
  },
  {
    id: "boardroom-atelier",
    name: "The Atelier Boardroom",
    type: "Corporate",
    capacitySeated: 42,
    capacityReception: 60,
    areaSqFt: "1,650 sq ft",
    description:
      "Quiet, light-filled executive strategy studio crafted for leadership offsites, workshops, and creative sprints steps from the sea.",
    features: ["4K display & conferencing bar", "Garden coffee breakout deck", "Ergonomic timber seating", "Curated working lunch service"],
    image: "/images/villa-lounge.jpg",
    imageAlt: "Fictional Atelier Boardroom executive lounge setting",
  },
];
