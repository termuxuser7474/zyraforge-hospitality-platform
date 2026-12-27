export interface DemoBooking {
  ref: string;
  guestName: string;
  roomName: string;
  packageName: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  total: number;
  status: "Confirmed" | "Pending" | "Checked In" | "Cancelled";
}

export interface DemoEnquiry {
  id: string;
  name: string;
  category: "Wedding" | "Corporate" | "Group Stay" | "Restaurant" | "Spa" | "General";
  date: string;
  guests: number;
  status: "New" | "Contacted" | "Quoted" | "Closed";
  summary: string;
}

export interface DemoEventReservation {
  id: string;
  title: string;
  venue: string;
  date: string;
  guests: number;
  type: "Wedding" | "Corporate" | "Celebration";
  status: "Confirmed" | "Hold" | "Proposal Sent";
}

export const SEED_BOOKINGS: DemoBooking[] = [
  { ref: "CB-2026-4108", guestName: "Aarav Menon (Demo)", roomName: "Horizon Plunge Pool Villa", packageName: "Botanical Wellness Immersion", checkIn: "2027-01-12", checkOut: "2027-01-14", guests: "2A", total: 44640, status: "Confirmed" },
  { ref: "CB-2026-4109", guestName: "Priya Krishnan (Demo)", roomName: "Coastal Family Pavilion", packageName: "Family Shoreline Retreat", checkIn: "2027-01-15", checkOut: "2027-01-17", guests: "4A, 2C", total: 48020, status: "Checked In" },
  { ref: "CB-2026-4110", guestName: "Daniel Brooks (Demo)", roomName: "Ocean Breeze Suite", packageName: "Coastal Escape", checkIn: "2027-01-18", checkOut: "2027-01-20", guests: "2A", total: 29568, status: "Pending" },
  { ref: "CB-2026-4111", guestName: "Meera Nair (Demo)", roomName: "Sanctuary Lagoon Suite", packageName: "Botanical Wellness Immersion", checkIn: "2027-01-22", checkOut: "2027-01-24", guests: "2A", total: 34608, status: "Confirmed" },
  { ref: "CB-2026-4112", guestName: "Vikram Rao (Demo)", roomName: "Royal Palm Beach Residence", packageName: "Family Shoreline Retreat", checkIn: "2027-01-28", checkOut: "2027-01-30", guests: "5A, 2C", total: 72500, status: "Confirmed" },
  { ref: "CB-2026-4113", guestName: "Hannah Patel (Demo)", roomName: "Garden Courtyard Suite", packageName: "Coastal Escape", checkIn: "2027-02-02", checkOut: "2027-02-03", guests: "2A", total: 10640, status: "Cancelled" },
];

export const SEED_ENQUIRIES: DemoEnquiry[] = [
  { id: "ENQ-901", name: "Kavya Subramanian (Demo)", category: "Wedding", date: "2027-04-18", guests: 380, status: "Quoted", summary: "Two-day coastal ceremony using Palm Horizon Lawn & Bayview Conservatory." },
  { id: "ENQ-902", name: "Northstar Labs HR (Demo)", category: "Corporate", date: "2027-02-11", guests: 48, status: "New", summary: "Annual leadership offsite with Atelier Boardroom and evening lawn dinner." },
  { id: "ENQ-903", name: "Rohan Desai (Demo)", category: "Spa", date: "2027-01-19", guests: 2, status: "Contacted", summary: "Couple's Sanctuary Journey afternoon slot requested." },
  { id: "ENQ-904", name: "Ananya Iyer (Demo)", category: "Restaurant", date: "2027-01-14", guests: 8, status: "New", summary: "Private family alcove dinner at Saffron & Salt." },
  { id: "ENQ-905", name: "Suresh Kumar (Demo)", category: "Group Stay", date: "2027-03-06", guests: 24, status: "Closed", summary: "Block of 8 suites for milestone anniversary reunion." },
];

export const SEED_EVENTS: DemoEventReservation[] = [
  { id: "EV-201", title: "Coastal Horizon Wedding Reception", venue: "Palm Horizon Lawn", date: "2027-02-20", guests: 550, type: "Wedding", status: "Confirmed" },
  { id: "EV-202", title: "Meridian Product Design Summit", venue: "The Atelier Boardroom", date: "2027-02-26", guests: 36, type: "Corporate", status: "Confirmed" },
  { id: "EV-203", title: "Silver Jubilee Family Gala", venue: "Bayview Conservatory", date: "2027-03-08", guests: 210, type: "Celebration", status: "Hold" },
  { id: "EV-204", title: "Q1 Executive Coastal Retreat", venue: "The Grand Meridian Hall", date: "2027-03-21", guests: 160, type: "Corporate", status: "Proposal Sent" },
];

export const MONTHLY_REVENUE = [
  { month: "Jul", revenue: 1850000, occupancy: 62 },
  { month: "Aug", revenue: 2120000, occupancy: 69 },
  { month: "Sep", revenue: 1940000, occupancy: 64 },
  { month: "Oct", revenue: 2680000, occupancy: 78 },
  { month: "Nov", revenue: 3140000, occupancy: 84 },
  { month: "Dec", revenue: 3620000, occupancy: 91 },
];

