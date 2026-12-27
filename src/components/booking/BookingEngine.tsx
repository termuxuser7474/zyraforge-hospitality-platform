"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Download, Printer, Info, CalendarDays, Users } from "lucide-react";
import { ROOMS } from "@/data/rooms";
import { PACKAGES, BOOKING_ADDONS } from "@/data/packages";
import { BRAND, formatINR } from "@/data/brand";
import { Button } from "@/components/ui/Button";

function addDays(base: string, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

export function BookingEngine({ initialRoomSlug }: { initialRoomSlug?: string }) {
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [checkIn, setCheckIn] = useState(addDays(today, 7));
  const [checkOut, setCheckOut] = useState(addDays(today, 9));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomSlug, setRoomSlug] = useState(
    ROOMS.some((r) => r.slug === initialRoomSlug) ? (initialRoomSlug as string) : ROOMS[1].slug
  );
  const [packageId, setPackageId] = useState(PACKAGES[0].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [availabilityChecked, setAvailabilityChecked] = useState(true);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState<{
    ref: string;
    guestName: string;
    guestEmail: string;
    createdAt: string;
  } | null>(null);

  const selectedRoom = ROOMS.find((r) => r.slug === roomSlug) ?? ROOMS[0];
  const selectedPkg = PACKAGES.find((p) => p.id === packageId) ?? PACKAGES[0];

  const nights = useMemo(() => {
    const a = new Date(checkIn).getTime();
    const b = new Date(checkOut).getTime();
    if (Number.isNaN(a) || Number.isNaN(b) || b <= a) return 0;
    return Math.round((b - a) / 86400000);
  }, [checkIn, checkOut]);

  const totalGuests = adults + children;
  const fitsRoom = adults <= selectedRoom.maxAdults && children <= selectedRoom.maxChildren;
  const isAvailable = nights > 0 && fitsRoom && selectedRoom.availableUnitsSample > 0;

  const pricing = useMemo(() => {
    const roomBase = selectedRoom.nightlyRate * Math.max(nights, 1);
    const pkgDiscount = Math.round((roomBase * selectedPkg.perNightSavingsPct) / 100);
    const pkgFee = selectedPkg.priceModifierPerStay;
    const addonsTotal = selectedAddons.reduce((sum, id) => {
      const addon = BOOKING_ADDONS.find((a) => a.id === id);
      if (!addon) return sum;
      return sum + (addon.billing === "per_guest" ? addon.price * adults : addon.price);
    }, 0);
    const subtotal = roomBase - pkgDiscount + pkgFee + addonsTotal;
    const gst = Math.round(subtotal * 0.12);
    return { roomBase, pkgDiscount, pkgFee, addonsTotal, subtotal, gst, total: subtotal + gst };
  }, [selectedRoom, nights, selectedPkg, selectedAddons, adults]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (nights <= 0) return setError("Check-out date must be after check-in date.");
    if (!fitsRoom) return setError(`${selectedRoom.name} accommodates up to ${selectedRoom.maxAdults} adults and ${selectedRoom.maxChildren} children.`);
    if (guestName.trim().length < 2) return setError("Please enter a sample guest name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) return setError("Please enter a valid demo email.");
    setError("");
    setConfirmation({
      ref: `CB-DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      createdAt: new Date().toLocaleString("en-IN"),
    });
  };

  const downloadReceipt = () => {
    if (!confirmation) return;
    const lines = [
      `${BRAND.fullName} — SAMPLE BOOKING RECEIPT (DEMO)`,
      `====================================================`,
      `NOTE: This is a fictional demonstration receipt generated`,
      `by ZyraForge (https://zyraforge.in). No payment was taken`,
      `and no real reservation exists.`,
      ``,
      `Booking Reference : ${confirmation.ref}`,
      `Generated         : ${confirmation.createdAt}`,
      `Guest Name        : ${confirmation.guestName}`,
      `Email             : ${confirmation.guestEmail}`,
      `Room Category     : ${selectedRoom.name}`,
      `Package           : ${selectedPkg.name}`,
      `Check-In / Out    : ${checkIn} to ${checkOut} (${nights} nights)`,
      `Guests            : ${adults} Adults, ${children} Children`,
      ``,
      `PRICING SUMMARY (ILLUSTRATIVE INR)`,
      `Room Base         : ${formatINR(pricing.roomBase)}`,
      `Package Savings   : -${formatINR(pricing.pkgDiscount)}`,
      `Package Add-on    : ${formatINR(pricing.pkgFee)}`,
      `Optional Services : ${formatINR(pricing.addonsTotal)}`,
      `Illustrative GST  : ${formatINR(pricing.gst)} (12%)`,
      `----------------------------------------------------`,
      `TOTAL ESTIMATE    : ${formatINR(pricing.total)}`,
      `====================================================`,
    ].join("\n");
    const blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${confirmation.ref}-sample-receipt.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (confirmation) {
    return (
      <div className="bg-cream border border-brass/50 rounded-[2px] p-8 sm:p-10 space-y-6">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-8 h-8 text-success shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-brass-dark font-medium">
              Sample Reservation Confirmed (Simulated)
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-lagoon-deep mt-1">
              Reference: {confirmation.ref}
            </h2>
            <p className="text-[14px] text-driftwood mt-2 leading-relaxed">
              This confirmation is generated locally for portfolio demonstration. No card was charged, no email was sent, and no real hotel room has been held.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-alabaster p-5 border border-limestone-dark/60 rounded-[2px] text-[14px]">
          <div><dt className="text-[10px] uppercase tracking-[0.16em] text-driftwood">Guest</dt><dd className="font-medium text-lagoon-deep mt-0.5">{confirmation.guestName}</dd></div>
          <div><dt className="text-[10px] uppercase tracking-[0.16em] text-driftwood">Suite / Villa</dt><dd className="font-medium text-lagoon-deep mt-0.5">{selectedRoom.name}</dd></div>
          <div><dt className="text-[10px] uppercase tracking-[0.16em] text-driftwood">Package</dt><dd className="font-medium text-lagoon-deep mt-0.5">{selectedPkg.name}</dd></div>
          <div><dt className="text-[10px] uppercase tracking-[0.16em] text-driftwood">Dates</dt><dd className="font-medium text-lagoon-deep mt-0.5">{checkIn} → {checkOut} ({nights} nights)</dd></div>
          <div><dt className="text-[10px] uppercase tracking-[0.16em] text-driftwood">Guests</dt><dd className="font-medium text-lagoon-deep mt-0.5">{adults} Adults, {children} Children</dd></div>
          <div><dt className="text-[10px] uppercase tracking-[0.16em] text-driftwood">Illustrative Total</dt><dd className="font-serif text-2xl text-brass-dark mt-0.5">{formatINR(pricing.total)}</dd></div>
        </dl>

        <div className="flex flex-wrap gap-3 no-print">
          <Button type="button" variant="lagoon" onClick={downloadReceipt}>
            <Download className="w-4 h-4" aria-hidden="true" />
            Download Sample Receipt
          </Button>
          <Button type="button" variant="outline-lagoon" onClick={() => window.print()}>
            <Printer className="w-4 h-4" aria-hidden="true" />
            Print Confirmation
          </Button>
          <Button type="button" variant="brass" onClick={() => setConfirmation(null)}>
            New Demo Booking
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleConfirm} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <CalendarDays className="w-5 h-5 text-brass-dark" aria-hidden="true" />
            <h2 className="font-serif text-2xl sm:text-3xl text-lagoon-deep">1. Dates &amp; Guests</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="bk-in" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">Check-In</label>
              <input id="bk-in" type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="resort-input" />
            </div>
            <div>
              <label htmlFor="bk-out" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">Check-Out</label>
              <input id="bk-out" type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="resort-input" />
            </div>
            <div>
              <label htmlFor="bk-adults" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">Adults</label>
              <select id="bk-adults" value={adults} onChange={(e) => setAdults(Number(e.target.value))} className="resort-input">
                {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Adult" : "Adults"}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="bk-kids" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">Children</label>
              <select id="bk-kids" value={children} onChange={(e) => setChildren(Number(e.target.value))} className="resort-input">
                {[0, 1, 2, 3].map((n) => <option key={n} value={n}>{n} {n === 1 ? "Child" : "Children"}</option>)}
              </select>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Button type="button" variant="outline-lagoon" onClick={() => setAvailabilityChecked(true)}>
              Check Sample Availability
            </Button>
            {availabilityChecked && (
              <span className={`text-[12px] font-medium px-3 py-1.5 rounded-[2px] ${isAvailable ? "bg-[#e7f3ed] text-success" : "bg-[#fbe9e9] text-danger"}`}>
                {nights <= 0
                  ? "Select valid check-out after check-in"
                  : !fitsRoom
                    ? `Exceeds capacity (${selectedRoom.maxAdults}A / ${selectedRoom.maxChildren}C)`
                    : `${selectedRoom.availableUnitsSample} sample units open · ${nights} ${nights === 1 ? "night" : "nights"}`}
              </span>
            )}
          </div>
        </div>

        <div className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-brass-dark" aria-hidden="true" />
            <h2 className="font-serif text-2xl sm:text-3xl text-lagoon-deep">2. Room Category &amp; Package</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ROOMS.map((room) => {
              const active = room.slug === roomSlug;
              return (
                <button
                  key={room.slug}
                  type="button"
                  onClick={() => setRoomSlug(room.slug)}
                  className={`text-left p-4 rounded-[2px] border transition-colors cursor-pointer ${
                    active ? "border-brass bg-alabaster ring-1 ring-brass" : "border-limestone-dark/70 bg-cream hover:border-lagoon/50"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <p className="font-serif text-xl text-lagoon-deep leading-snug">{room.name}</p>
                    <p className="text-[13px] font-medium text-brass-dark whitespace-nowrap">{formatINR(room.nightlyRate)}/nt</p>
                  </div>
                  <p className="text-[12px] text-driftwood mt-1">
                    {room.sizeSqFt} sq ft · Up to {room.maxAdults}A, {room.maxChildren}C · {room.availableUnitsSample} open (demo)
                  </p>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-limestone-dark/50">
            <label htmlFor="bk-pkg" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-2">
              Curated Package
            </label>
            <select id="bk-pkg" value={packageId} onChange={(e) => setPackageId(e.target.value)} className="resort-input">
              {PACKAGES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} {p.perNightSavingsPct > 0 ? `(Save ${p.perNightSavingsPct}% on stay)` : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6 sm:p-8 space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl text-lagoon-deep">3. Optional Add-On Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BOOKING_ADDONS.map((addon) => {
              const checked = selectedAddons.includes(addon.id);
              return (
                <label
                  key={addon.id}
                  className={`flex items-start gap-3 p-4 border rounded-[2px] cursor-pointer transition-colors ${
                    checked ? "border-brass bg-alabaster" : "border-limestone-dark/70 hover:border-lagoon/40"
                  }`}
                >
                  <input type="checkbox" checked={checked} onChange={() => toggleAddon(addon.id)} className="mt-1 accent-lagoon w-4 h-4 shrink-0" />
                  <div className="flex-1">
                    <div className="flex justify-between gap-2">
                      <span className="font-medium text-[14px] text-lagoon-deep">{addon.name}</span>
                      <span className="text-[12px] font-medium text-brass-dark whitespace-nowrap">
                        +{formatINR(addon.price)}{addon.billing === "per_guest" ? "/adult" : ""}
                      </span>
                    </div>
                    <p className="text-[12px] text-driftwood mt-1">{addon.description}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        <div className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6 sm:p-8 space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl text-lagoon-deep">4. Sample Guest Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="bk-name" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">Guest Name (Demo)</label>
              <input id="bk-name" type="text" value={guestName} onChange={(e) => setGuestName(e.target.value)} className="resort-input" placeholder="e.g. Demo Traveller" />
            </div>
            <div>
              <label htmlFor="bk-email" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">Email (Demo)</label>
              <input id="bk-email" type="email" value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} className="resort-input" placeholder="demo@example.invalid" />
            </div>
          </div>
          {error && <p role="alert" className="text-[13px] text-danger font-medium">{error}</p>}
        </div>
      </div>

      {/* Live Sticky Summary */}
      <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-lagoon text-alabaster rounded-[2px] p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">Live Estimate (Demo INR)</p>
          <h2 className="font-serif text-3xl text-cream mt-1">Booking Summary</h2>
        </div>

        <div className="text-[13px] space-y-1.5 border-y border-cream/15 py-4">
          <p className="font-medium text-cream text-[15px]">{selectedRoom.name}</p>
          <p className="text-alabaster/75">{selectedPkg.name}</p>
          <p className="text-alabaster/75">{checkIn} → {checkOut} ({Math.max(nights, 0)} nights)</p>
          <p className="text-alabaster/75">{totalGuests} guests ({adults}A, {children}C)</p>
        </div>

        <dl className="space-y-2.5 text-[14px]">
          <div className="flex justify-between"><dt className="text-alabaster/80">Room ({Math.max(nights, 1)} nights)</dt><dd>{formatINR(pricing.roomBase)}</dd></div>
          {pricing.pkgDiscount > 0 && (
            <div className="flex justify-between text-champagne"><dt>Package Savings ({selectedPkg.perNightSavingsPct}%)</dt><dd>-{formatINR(pricing.pkgDiscount)}</dd></div>
          )}
          {pricing.pkgFee > 0 && (
            <div className="flex justify-between"><dt className="text-alabaster/80">Package Inclusions</dt><dd>{formatINR(pricing.pkgFee)}</dd></div>
          )}
          {pricing.addonsTotal > 0 && (
            <div className="flex justify-between"><dt className="text-alabaster/80">Optional Add-Ons</dt><dd>{formatINR(pricing.addonsTotal)}</dd></div>
          )}
          <div className="flex justify-between"><dt className="text-alabaster/80">Illustrative GST (12%)</dt><dd>{formatINR(pricing.gst)}</dd></div>
          <div className="flex justify-between items-baseline pt-3 border-t border-cream/20">
            <dt className="uppercase tracking-[0.16em] text-[11px] text-champagne">Estimated Total</dt>
            <dd className="font-serif text-3xl text-cream">{formatINR(pricing.total)}</dd>
          </div>
        </dl>

        <Button type="submit" variant="brass" className="w-full">
          Confirm Demo Booking
        </Button>

        <div className="flex items-start gap-2 text-[11px] text-alabaster/70 leading-relaxed">
          <Info className="w-3.5 h-3.5 text-champagne shrink-0 mt-0.5" aria-hidden="true" />
          <span>Simulated checkout only. No real payment or database booking occurs.</span>
        </div>
      </aside>
    </form>
  );
}

