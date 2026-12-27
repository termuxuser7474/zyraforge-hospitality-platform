"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_CATEGORIES, FAQS, type FaqCategory } from "@/data/faqs";

export function FaqAccordion() {
  const [cat, setCat] = useState<FaqCategory | "All">("All");
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const items = cat === "All" ? FAQS : FAQS.filter((f) => f.category === cat);

  return (
    <div className="space-y-8">
      <div role="tablist" aria-label="Filter FAQ categories" className="flex flex-wrap gap-2">
        {(["All", ...FAQ_CATEGORIES] as const).map((c) => (
          <button
            key={c}
            role="tab"
            type="button"
            aria-selected={cat === c}
            onClick={() => setCat(c)}
            className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] rounded-[2px] border transition-colors min-h-[42px] cursor-pointer ${
              cat === c
                ? "bg-lagoon text-cream border-lagoon"
                : "bg-transparent text-driftwood border-limestone-dark hover:border-lagoon"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="divide-y divide-limestone-dark/70 border-y border-limestone-dark/70 bg-cream rounded-[2px]">
        {items.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? "" : item.id)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-alabaster/60 transition-colors cursor-pointer"
              >
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-brass-dark font-medium mb-1">
                    {item.category}
                  </span>
                  <span className="font-serif text-xl sm:text-2xl text-lagoon-deep">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-brass-dark shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-6 text-[15px] text-driftwood leading-[1.75] max-w-3xl">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

