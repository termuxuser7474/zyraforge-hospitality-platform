"use client";

import React, { useState, useRef, useEffect } from "react";
import { CheckCircle2, AlertCircle, MessageSquare, Info, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BRAND } from "@/data/brand";

const CATEGORIES = [
  "Wedding enquiry",
  "Corporate outing",
  "Group reservation",
  "Private celebration",
  "Restaurant reservation",
  "Spa appointment",
  "General enquiry",
] as const;

type Category = (typeof CATEGORIES)[number];

export function EnquiryForm({ defaultCategory = "General enquiry" }: { defaultCategory?: Category }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<Category>(defaultCategory);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!previewOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [previewOpen]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[\d\s+\-()]{7,18}$/.test(phone.trim())) next.phone = "Please enter a valid demo phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Please enter a valid email address.";
    if (message.trim().length < 10) next.message = "Please add brief details (minimum 10 characters).";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedRef(`ENQ-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const whatsappMessage = `Hello ${BRAND.name} (Portfolio Demo)%0ACategory: ${category}%0AName: ${name || "Guest"}%0ADate: ${date || "Flexible"}%0AGuests: ${guests}%0AMessage: ${message || "Requesting illustrative brochure"}`;

  if (submittedRef) {
    return (
      <div role="status" aria-live="polite" className="bg-cream border border-brass/50 rounded-[2px] p-8 sm:p-10 space-y-5">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-success shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-brass-dark font-medium">
              Demo Enquiry Logged Locally · Ref {submittedRef}
            </p>
            <h3 className="font-serif text-3xl text-lagoon-deep mt-1">Thank you, {name}</h3>
            <p className="text-[14px] text-driftwood leading-[1.75] mt-2">
              This submission ran purely in local browser state for demonstration.{" "}
              <strong>No email, SMS, or WhatsApp message was sent</strong> to any external recipient.
            </p>
          </div>
        </div>
        <Button type="button" variant="outline-lagoon" onClick={() => { setSubmittedRef(null); setName(""); setPhone(""); setEmail(""); setDate(""); setMessage(""); }}>
          Submit Another Demo Enquiry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <form
        ref={formRef}
        noValidate
        onSubmit={handleSubmit}
        className="bg-cream border border-limestone-dark/80 rounded-[2px] p-6 sm:p-9 space-y-5"
      >
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-brass-dark font-medium">
            Multi-Workflow Enquiry Desk
          </p>
          <h2 className="font-serif text-3xl text-lagoon-deep mt-1">Send a Demo Enquiry</h2>
          <div className="mt-3 flex items-start gap-2.5 bg-limestone/60 border border-limestone-dark/60 p-3.5 rounded-[2px] text-[12px] text-driftwood">
            <Info className="w-4 h-4 text-brass-dark shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Simulated workflow only — forms never transmit data externally or contact any real business.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enq-name" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">
              Full Name <span className="text-danger">*</span>
            </label>
            <input id="enq-name" name="name" type="text" autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }} className="resort-input" placeholder="e.g. Aarav Menon" />
            {errors.name && <p role="alert" className="mt-1 flex items-center gap-1 text-[12px] text-danger"><AlertCircle className="w-3.5 h-3.5" />{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="enq-phone" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">
              Phone (Demo) <span className="text-danger">*</span>
            </label>
            <input id="enq-phone" name="phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setErrors((p) => ({ ...p, phone: "" })); }} className="resort-input" placeholder="+91 00000 00000" />
            {errors.phone && <p role="alert" className="mt-1 flex items-center gap-1 text-[12px] text-danger"><AlertCircle className="w-3.5 h-3.5" />{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enq-email" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">
              Email Address <span className="text-danger">*</span>
            </label>
            <input id="enq-email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }} className="resort-input" placeholder="guest@example.invalid" />
            {errors.email && <p role="alert" className="mt-1 flex items-center gap-1 text-[12px] text-danger"><AlertCircle className="w-3.5 h-3.5" />{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="enq-cat" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">
              Enquiry Type
            </label>
            <select id="enq-cat" name="category" value={category} onChange={(e) => setCategory(e.target.value as Category)} className="resort-input">
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enq-date" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">
              Preferred Date
            </label>
            <input id="enq-date" name="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="resort-input" />
          </div>
          <div>
            <label htmlFor="enq-guests" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">
              Estimated Guests
            </label>
            <input id="enq-guests" name="guests" type="text" inputMode="numeric" value={guests} onChange={(e) => setGuests(e.target.value)} className="resort-input" />
          </div>
        </div>

        <div>
          <label htmlFor="enq-msg" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">
            Message &amp; Preferences <span className="text-danger">*</span>
          </label>
          <textarea id="enq-msg" name="message" rows={4} value={message} onChange={(e) => { setMessage(e.target.value); setErrors((p) => ({ ...p, message: "" })); }} className="resort-input resize-y" placeholder="Share event details, spa slot preference, or dining requests..." />
          {errors.message && <p role="alert" className="mt-1 flex items-center gap-1 text-[12px] text-danger"><AlertCircle className="w-3.5 h-3.5" />{errors.message}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button type="submit" variant="lagoon">Submit Demo Enquiry</Button>
          <Button type="button" variant="outline-lagoon" onClick={() => setPreviewOpen(true)}>
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            WhatsApp Preview
          </Button>
        </div>
      </form>

      {previewOpen && (
        <div role="dialog" aria-modal="true" aria-label="WhatsApp Enquiry Preview" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-lagoon-deep/70 backdrop-blur-sm">
          <div className="bg-cream border border-limestone-dark rounded-[2px] max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.2em] text-brass-dark font-medium">
                Simulated WhatsApp Preview
              </p>
              <button type="button" aria-label="Close preview" onClick={() => setPreviewOpen(false)} className="p-1.5 text-driftwood hover:text-lagoon-deep cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-[#e8f4ec] border border-[#b9dec5] rounded-[4px] p-4 text-[13px] text-ink whitespace-pre-wrap leading-relaxed">
              {decodeURIComponent(whatsappMessage.replace(/%0A/g, "\n"))}
            </div>
            <p className="text-[12px] text-driftwood">
              Preview only — outbound WhatsApp links are intentionally disabled in this portfolio demonstration.
            </p>
            <Button type="button" variant="lagoon" className="w-full" onClick={() => setPreviewOpen(false)}>
              Close Preview
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

