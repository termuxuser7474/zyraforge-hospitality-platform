import { Waves, Utensils, Flower2, Sparkles } from "lucide-react";

const ITEMS = [
  { icon: Waves, label: "Private Coastal Sanctuary" },
  { icon: Utensils, label: "Seasonal Coastal Dining" },
  { icon: Flower2, label: "Botanical Spa & Wellness" },
  { icon: Sparkles, label: "Interactive Demo & Admin" },
];

export function PolicyStrip() {
  return (
    <div className="bg-gradient-to-r from-lagoon-deep via-[#0c262e] to-lagoon-deep text-alabaster border-t border-brass/35 border-b border-cream/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-cream/12">
          {ITEMS.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center justify-start lg:justify-center gap-3 py-3 lg:py-3.5 lg:px-4 text-[11px] sm:text-[12px] tracking-[0.12em] uppercase text-alabaster/92"
            >
              <Icon className="w-4 h-4 text-champagne shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

