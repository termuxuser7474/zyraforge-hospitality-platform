"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { ROUTES } from "@/data/brand";

export function StickyBookingBar() {
  const pathname = usePathname() || "/";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  if (pathname.startsWith("/admin") || pathname.startsWith("/booking")) return null;

  return (
    <div
      className={`fixed bottom-4 right-4 z-30 md:bottom-6 md:right-6 no-print transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      aria-hidden={!visible}
    >
      <Link
        href={ROUTES.booking}
        tabIndex={visible ? 0 : -1}
        className="inline-flex items-center gap-2.5 px-5 py-3 bg-brass text-cream border border-cream/25 rounded-full shadow-lg shadow-lagoon-deep/30 text-[11px] font-medium uppercase tracking-[0.18em] hover:bg-brass-dark transition-colors min-h-[46px]"
      >
        <CalendarDays className="w-4 h-4" aria-hidden="true" />
        <span>Book Demo Stay</span>
      </Link>
    </div>
  );
}

