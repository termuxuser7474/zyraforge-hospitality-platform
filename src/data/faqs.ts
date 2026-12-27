export type FaqCategory = "Reservations" | "Rooms & Stay" | "Dining & Spa" | "Events" | "Portfolio Demo";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  "Reservations",
  "Rooms & Stay",
  "Dining & Spa",
  "Events",
  "Portfolio Demo",
];

export const FAQS: FaqItem[] = [
  {
    id: "f1",
    category: "Reservations",
    question: "How does the online booking calculator work?",
    answer:
      "This portfolio demo includes an interactive client-side reservation simulator. Choose dates, adults, children, a room category, package, and optional add-ons to see simulated availability, live INR totals (including illustrative GST), a sample booking reference, and a downloadable demo receipt.",
  },
  {
    id: "f2",
    category: "Reservations",
    question: "Is my credit card charged or is a real booking created?",
    answer:
      "No. No payment gateway is connected, no real bookings are generated, and no personal information leaves your browser. Everything operates locally for demonstration purposes only.",
  },
  {
    id: "f3",
    category: "Rooms & Stay",
    question: "What are the sample check-in and check-out timings?",
    answer:
      "For this fictional resort concept, sample check-in begins at 2:00 PM and check-out is at 11:00 AM. Early check-in and late checkout options can be requested via the enquiry workflow.",
  },
  {
    id: "f4",
    category: "Rooms & Stay",
    question: "Which room suits larger families or groups?",
    answer:
      "The Coastal Family Pavilion (1,280 sq ft, 2 interconnected bedrooms, sleeps up to 7) and Royal Palm Beach Residence (1,950 sq ft, 3 bedrooms, sleeps up to 8) are designed specifically for families and multi-generational groups.",
  },
  {
    id: "f5",
    category: "Dining & Spa",
    question: "Are vegetarian and child-friendly menus available?",
    answer:
      "Yes. Both Saffron & Salt and The Palm Veranda highlight seasonal botanical vegetarian dishes alongside coastal seafood and freshly prepared kid-friendly favourites.",
  },
  {
    id: "f6",
    category: "Dining & Spa",
    question: "Can non-resident guests book spa appointments or dinner?",
    answer:
      "In the fictional resort workflow, day visitors can submit a restaurant reservation or spa appointment request directly through the Contact & Enquiries page.",
  },
  {
    id: "f7",
    category: "Events",
    question: "What event capacities does Ceyra Bay support?",
    answer:
      "Sample venue specs range from 42 seated guests in The Atelier Boardroom up to 1,200 reception guests on the open-air Palm Horizon Lawn, plus two climate-controlled halls (Bayview Conservatory and The Grand Meridian Hall).",
  },
  {
    id: "f8",
    category: "Portfolio Demo",
    question: "Is Ceyra Bay Coastal Resort a real property?",
    answer:
      "No. Ceyra Bay Coastal Resort & Spa is a completely fictional hospitality brand designed and developed by ZyraForge (https://zyraforge.in) to showcase modern web architecture, interactive booking UX, and full-stack admin dashboard capabilities.",
  },
];

