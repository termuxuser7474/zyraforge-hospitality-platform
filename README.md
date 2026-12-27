# Ceyra Bay Coastal Resort & Spa — ZyraForge Portfolio Demo

A fictional luxury coastal resort website, interactive reservation calculator, multi-workflow enquiry desk, and 10-module simulated admin dashboard — **Designed & Developed by [ZyraForge](https://zyraforge.in)**.

> **Disclosure:** This is a fictional hospitality website developed by ZyraForge for portfolio and demonstration purposes. All resort information, packages, prices, availability counts, bookings, and admin analytics are illustrative. No real payments are processed, no personal data is collected or transmitted, and no real reservations are created.

---

## Key Capabilities Showcased

- **Original Fictional Brand Identity:** *Ceyra Bay Coastal Resort & Spa* (`#0E2A32` deep lagoon slate, `#173B37` canopy green, `#F8F5EF` sunlit alabaster, `#ECE4D6` limestone sand, `#B97343` brushed terracotta brass, `Cormorant Garamond` + `Plus Jakarta Sans`).
- **Complete Hospitality Website:**
  - Home, About, Rooms & Suites (with comparison table), 6 Individual Room Detail pages (`/rooms/[slug]/`), Dining & Restaurants, Experiences & Activities, Spa & Wellness, Weddings & Celebrations, Corporate Events, Packages & Offers, Filterable Gallery (with `<dialog>` lightbox), FAQs, Legal pages, and Custom 404.
- **Interactive Demo Booking System (`/booking/`):**
  - Check-in/check-out date validation, adult/child guest capacity checks, sample availability indicator, dynamic INR package & add-on pricing, illustrative 12% GST calculation, confirmation reference generator, print view, and downloadable sample receipt (`.txt`).
- **Multi-Workflow Enquiry Desk (`/contact/`):**
  - Weddings, corporate outings, group reservations, private celebrations, restaurant reservations, spa appointments, general enquiries, plus a safe offline WhatsApp message preview modal.
- **Admin Dashboard Demonstration (`/admin/`):**
  - 10 interactive modules running on local React state: Overview KPIs, Bookings (status cycling), Room Inventory (`+`/`−`), Enquiries, Packages & Rates editing, Dining Menu management, Event Halls, Gallery previews, Revenue & Occupancy reports, and Settings.
- **Portfolio Case Study (`/portfolio-case-study/`):**
  - Explicitly indexable case study detailing architecture, design decisions, stack, workflows, and available production integrations.

---

## Stock Media & Licensing

All **16 local photographs** inside `public/images/` are verified **CC0 / Creative Commons** stock images sourced from Wikimedia Commons. Full photographer details, licenses, and source URLs are documented in [MEDIA_LICENSES.md](MEDIA_LICENSES.md).

---

## Local Development

```bash
# Install dependencies
npm install

# Type check
npm run typecheck

# Development server
npm run dev

# Production build & start
npm run build
npm run start
```

Open `http://localhost:3000/`.
- **Booking Simulator:** `http://localhost:3000/booking/`
- **Admin Dashboard:** `http://localhost:3000/admin/`
- **Case Study:** `http://localhost:3000/portfolio-case-study/`

---

## Production Integration Scope

If commissioned for a real hospitality client, the local simulations can be replaced with:
- PostgreSQL / Cloud Firestore persistence with transactional room-locking
- Razorpay or Stripe payment checkout + GST PDF invoicing
- Role-based authentication & audit logging for the Admin Dashboard
- Transactional Email / SMS / WhatsApp Business API notifications
- Channel manager / OTA inventory sync and headless CMS integration

---

Designed & Developed by **[ZyraForge](https://zyraforge.in)**.
