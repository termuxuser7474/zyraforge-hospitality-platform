export type GalleryCategory =
  | "All"
  | "Sanctuary & Pools"
  | "Suites & Villas"
  | "Dining"
  | "Wellness & Shore"
  | "Weddings & Events";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  span?: "wide" | "normal";
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Sanctuary & Pools",
  "Suites & Villas",
  "Dining",
  "Wellness & Shore",
  "Weddings & Events",
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: "g1", src: "/images/resort-hero.jpg", alt: "Sunset infinity pool bordered by palm trees at Ceyra Bay", caption: "Main Horizon Pool at Dusk", category: "Sanctuary & Pools", span: "wide" },
  { id: "g2", src: "/images/infinity-pool.jpg", alt: "Thatched coastal villa overlooking tranquil swimming pool", caption: "Villa Pool Bridge & Deck", category: "Sanctuary & Pools", span: "normal" },
  { id: "g3", src: "/images/resort-lagoon.jpg", alt: "Warm sandstone resort architecture overlooking calm turquoise lagoon", caption: "Reflective Lagoon Promenade", category: "Sanctuary & Pools", span: "normal" },
  { id: "g4", src: "/images/suite-ocean.jpg", alt: "Bright canopy bed inside the Ocean Breeze Suite", caption: "Ocean Breeze Suite", category: "Suites & Villas", span: "wide" },
  { id: "g5", src: "/images/suite-garden.jpg", alt: "Timber wardrobes and canopy bed in Garden Courtyard Suite", caption: "Garden Courtyard Suite", category: "Suites & Villas", span: "normal" },
  { id: "g6", src: "/images/villa-lounge.jpg", alt: "Sanctuary Lagoon Suite lounge with arched doors and cane sofa", caption: "Sanctuary Lagoon Lounge", category: "Suites & Villas", span: "normal" },
  { id: "g7", src: "/images/dining-feast.jpg", alt: "Seasonal plated coastal dining at Saffron and Salt", caption: "Saffron & Salt Coastal Plate", category: "Dining", span: "normal" },
  { id: "g8", src: "/images/resort-lagoon.jpg", alt: "The Palm Veranda waterside garden dining terrace", caption: "The Palm Veranda Waterside", category: "Dining", span: "wide" },
  { id: "g9", src: "/images/beach-sunset.jpg", alt: "Pastel sunset over ocean framed by palms", caption: "Shoreline Tea Deck Sunset", category: "Wellness & Shore", span: "normal" },
  { id: "g10", src: "/images/coastal-palms.jpg", alt: "Dusk sky glowing behind tall coastal palms", caption: "Coastal Dusk Silhouette", category: "Wellness & Shore", span: "normal" },
  { id: "g11", src: "/images/beachfront-dawn.jpg", alt: "Golden sunrise across shallow calm bay waters", caption: "Dawn Walk by the Bay", category: "Wellness & Shore", span: "wide" },
  { id: "g12", src: "/images/beach-cabanas.jpg", alt: "Timber beach shade cabanas lined beneath coconut palms", caption: "Private Palm Cabanas", category: "Wellness & Shore", span: "normal" },
  { id: "g13", src: "/images/spa-sanctuary.jpg", alt: "Calm spa therapy setting with warm stones and botanicals", caption: "Botanical Wellness Pavilion", category: "Wellness & Shore", span: "normal" },
  { id: "g14", src: "/images/beach-volley.jpg", alt: "Sandy beach volleyball court beside green lawn", caption: "Shoreline Court Games", category: "Sanctuary & Pools", span: "normal" },
  { id: "g15", src: "/images/wedding-hall.jpg", alt: "Bayview Conservatory reception hall with warm string lights", caption: "Bayview Conservatory Setup", category: "Weddings & Events", span: "wide" },
  { id: "g16", src: "/images/banquet-grand.jpg", alt: "Chandelier-lit Grand Meridian Hall prepared for gala banquet", caption: "The Grand Meridian Hall", category: "Weddings & Events", span: "normal" },
  { id: "g17", src: "/images/villa-lounge.jpg", alt: "Light-filled executive salon for offsite sessions", caption: "Executive Strategy Salon", category: "Weddings & Events", span: "normal" },
  { id: "g18", src: "/images/tropical-pool.jpg", alt: "White sandy shoreline bordered by lush tropical palms", caption: "Private Cove Shoreline", category: "Wellness & Shore", span: "wide" },
];
