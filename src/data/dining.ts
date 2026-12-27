export interface DiningVenue {
  id: string;
  name: string;
  cuisine: string;
  hoursSample: string;
  setting: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface MenuEntry {
  id: string;
  venue: string;
  category: "Starter" | "Coastal Main" | "Grill" | "Vegetarian" | "Dessert" | "Beverage";
  name: string;
  description: string;
  price: number;
  dietary: "Veg" | "Seafood" | "Non-Veg";
  featured: boolean;
}

export const DINING_VENUES: DiningVenue[] = [
  {
    id: "saffron-and-salt",
    name: "Saffron & Salt",
    cuisine: "Refined Coastal & Regional Indian",
    hoursSample: "Lunch 12:30 PM – 3:00 PM · Dinner 7:00 PM – 10:30 PM (Sample)",
    setting: "Indoor Air-Conditioned Salon",
    description:
      "A calm dining room celebrating slow-cooked heritage recipes, small-boat coastal catches, stone-ground spices, and heirloom grains — plated with modern restraint.",
    highlights: [
      "Daily chef's tasting menu (demo)",
      "Locally inspired seafood & botanical vegetarian tracks",
      "Private 12-seat family alcove",
    ],
    image: "/images/dining-feast.jpg",
    imageAlt: "Fictional Saffron and Salt coastal dining presentation",
  },
  {
    id: "palm-veranda",
    name: "The Palm Veranda",
    cuisine: "All-Day Tropical Kitchen & Wood-Fired Fare",
    hoursSample: "Breakfast 7:00 AM – 10:30 AM · All Day until 10:00 PM (Sample)",
    setting: "Open-Air Garden Terrace",
    description:
      "Sunlit morning breakfasts, artisan flatbreads, seasonal salads, and relaxed family lunches served under swaying palms beside the reflective lagoon.",
    highlights: [
      "Complimentary morning breakfast for staying guests",
      "Live coastal grill stations on weekends",
      "Kid-friendly freshly prepared favourites",
    ],
    image: "/images/resort-lagoon.jpg",
    imageAlt: "Fictional Palm Veranda outdoor waterside dining terrace",
  },
  {
    id: "shoreline-tea-deck",
    name: "Shoreline Tea Deck",
    cuisine: "Single-Estate Teas, Artisanal Coffee & Small Plates",
    hoursSample: "4:00 PM – 7:30 PM Daily (Sample)",
    setting: "Beachfront Timber Deck",
    description:
      "Pause at golden hour over hand-poured estate teas, coastal mocktails, and light savoury bites as sea breezes sweep across the bay.",
    highlights: [
      "Curated botanical mocktail & cold-brew menu",
      "Sunset high-tea reservation available",
      "Open seating overlooking the palms",
    ],
    image: "/images/beach-sunset.jpg",
    imageAlt: "Fictional Shoreline Tea Deck ocean sunset framed by coconut palms",
  },
];

export const SAMPLE_MENU_ITEMS: MenuEntry[] = [
  {
    id: "m-1",
    venue: "Saffron & Salt",
    category: "Starter",
    name: "Charred Curry-Leaf Prawns",
    description: "Wild coastal prawns tossed in smoked garlic butter and crisp curry leaves.",
    price: 820,
    dietary: "Seafood",
    featured: true,
  },
  {
    id: "m-2",
    venue: "Saffron & Salt",
    category: "Coastal Main",
    name: "Heirloom Coconut Fish Moilee",
    description: "Gentle turmeric-infused coconut broth with seared seasonal reef fish and appam.",
    price: 1180,
    dietary: "Seafood",
    featured: true,
  },
  {
    id: "m-3",
    venue: "Saffron & Salt",
    category: "Vegetarian",
    name: "Smoked Jackfruit & Saffron Pulao",
    description: "Slow-braised tender jackfruit layered with aged basmati and toasted cashews.",
    price: 760,
    dietary: "Veg",
    featured: true,
  },
  {
    id: "m-4",
    venue: "The Palm Veranda",
    category: "Grill",
    name: "Wood-Fired Peppercorn Chicken",
    description: "Free-range chicken marinated in crushed Tellicherry pepper and lime zest.",
    price: 890,
    dietary: "Non-Veg",
    featured: false,
  },
  {
    id: "m-5",
    venue: "The Palm Veranda",
    category: "Dessert",
    name: "Cardamom Jaggery Panna Cotta",
    description: "Silky palm-jaggery cream crowned with roasted pistachio crumble.",
    price: 460,
    dietary: "Veg",
    featured: true,
  },
  {
    id: "m-6",
    venue: "Shoreline Tea Deck",
    category: "Beverage",
    name: "Tender Coconut & Hibiscus Spritz",
    description: "Chilled coastal coconut water infused with hibiscus petal and fresh mint.",
    price: 340,
    dietary: "Veg",
    featured: true,
  },
];
