"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight, LayoutDashboard } from "lucide-react";
import { BRAND, PRIMARY_NAV, ROUTES } from "@/data/brand";

function norm(p: string) {
  if (!p) return "/";
  return p.endsWith("/") ? p : `${p}/`;
}

const SOLID_TOP_PREFIXES = ["/privacy-policy/", "/terms-and-conditions/", "/cancellation-policy/", "/admin/"];

export function Header() {
  const pathname = norm(usePathname() || "/");
  const isAdmin = pathname.startsWith("/admin/");
  const solidTop =
    SOLID_TOP_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    (!Object.values(ROUTES).some((r) => typeof r === "string" && norm(r) === pathname) &&
      !pathname.startsWith("/rooms/"));

  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenDropdown(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;
    const threshold = 1 / Math.max(window.innerWidth, 320);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < threshold && drawer.open) {
          drawer.close();
          setDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [threshold, 0.99] }
    );
    observer.observe(sheet);
    return () => observer.disconnect();
  }, []);

  if (isAdmin) return null;

  const openDrawer = async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;
    drawer.showModal();
    setDrawerOpen(true);
    if (typeof CSS !== "undefined" && !CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: 0, behavior: "instant" });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    scroller.scrollTo({ left: sheet.offsetWidth, behavior: "auto" });
  };

  const closeDrawer = () => {
    const scroller = scrollerRef.current;
    const drawer = drawerRef.current;
    if (!scroller || !drawer) return;
    scroller.scrollTo({ left: 0, behavior: "auto" });
    window.setTimeout(() => {
      if (drawer.open && scroller.scrollLeft < 2) {
        drawer.close();
        setDrawerOpen(false);
      }
    }, 320);
  };

  const solid = scrolled || solidTop;

  return (
    <>
      <header
        style={{ paddingTop: "max(0px, env(safe-area-inset-top))" }}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          solid
            ? "bg-alabaster/96 backdrop-blur-md border-b border-limestone-dark/70 text-lagoon-deep"
            : "bg-gradient-to-b from-lagoon-deep/78 via-lagoon-deep/36 to-transparent text-cream"
        }`}
      >
        <div
          className={`max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-4 transition-[padding] duration-300 ${
            solid ? "py-3.5" : "py-5"
          }`}
        >
          <Link href={ROUTES.home} className="flex flex-col leading-none shrink-0" aria-label="Ceyra Bay Home">
            <span className="font-serif text-[26px] sm:text-[28px] tracking-[0.04em] font-medium">
              {BRAND.name}
            </span>
            <span
              className={`text-[9px] uppercase tracking-[0.28em] mt-1 transition-colors ${
                solid ? "text-brass-dark" : "text-champagne"
              }`}
            >
              Coastal Resort · Portfolio Demo
            </span>
          </Link>

          <nav ref={navRef} aria-label="Primary navigation" className="hidden xl:flex items-center gap-6">
            {PRIMARY_NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === norm(item.href) ||
                    (item.children?.some((c) => pathname === norm(c.href)) ?? false) ||
                    (item.label === "Stay" && pathname.startsWith("/rooms/"));

              if (item.children) {
                const open = openDropdown === item.label;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-haspopup="true"
                      onClick={() => setOpenDropdown(open ? null : item.label)}
                      className={`inline-flex items-center gap-1 py-2 text-[11px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${
                        active ? (solid ? "text-brass-dark" : "text-champagne") : "hover:text-champagne"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    {open && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[300px]">
                        <div className="bg-cream text-ink border border-limestone-dark/80 rounded-[2px] shadow-xl py-2">
                          {item.children.map((sub) => {
                            const subActive = pathname === norm(sub.href);
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                className={`block px-5 py-3 hover:bg-alabaster transition-colors ${subActive ? "bg-alabaster" : ""}`}
                              >
                                <span
                                  className={`block text-[11px] font-medium uppercase tracking-[0.14em] ${
                                    subActive ? "text-brass-dark" : "text-lagoon-deep"
                                  }`}
                                >
                                  {sub.label}
                                </span>
                                <span className="block text-[12px] text-driftwood mt-0.5 leading-snug">
                                  {sub.description}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`py-2 text-[11px] uppercase tracking-[0.16em] font-medium transition-colors relative ${
                    active ? (solid ? "text-brass-dark" : "text-champagne") : "hover:text-champagne"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute bottom-0 inset-x-0 h-[1px] ${solid ? "bg-brass-dark" : "bg-champagne"}`}
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href={ROUTES.admin}
              title="Open Admin Dashboard Demo"
              className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] rounded-[2px] border transition-colors min-h-[42px] ${
                solid
                  ? "border-lagoon/25 text-lagoon-deep hover:border-lagoon hover:bg-limestone/60"
                  : "border-cream/40 text-cream hover:bg-cream/12"
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Admin</span>
            </Link>

            <Link
              href={ROUTES.booking}
              className={`hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] rounded-[2px] border transition-colors min-h-[42px] ${
                solid
                  ? "bg-lagoon text-cream border-lagoon hover:bg-canopy"
                  : "bg-brass text-cream border-brass hover:bg-brass-dark"
              }`}
            >
              <span>Book Stay</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className={`xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-[2px] border transition-colors cursor-pointer ${
                solid
                  ? "border-lagoon/25 text-lagoon-deep hover:bg-limestone/60"
                  : "border-cream/40 text-cream hover:bg-cream/12"
              }`}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="nav-drawer"
        aria-label="Mobile navigation menu"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) closeDrawer();
        }}
        onCancel={(e) => {
          if (e.cancelable) {
            e.preventDefault();
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="nav-drawer-scroller">
          <nav ref={sheetRef} className="nav-drawer-sheet flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-cream/15">
                <div>
                  <span className="font-serif text-2xl text-cream block leading-none">{BRAND.name}</span>
                  <span className="text-[9px] uppercase tracking-[0.26em] text-champagne mt-1 block">
                    ZyraForge Demo
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close menu"
                  autoFocus
                  className="inline-flex items-center justify-center w-11 h-11 rounded-[2px] border border-cream/20 text-alabaster cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-5 space-y-1">
                {PRIMARY_NAV.map((item) => {
                  const expanded = mobileExpanded === item.label;
                  if (item.children) {
                    return (
                      <li key={item.label} className="border-b border-cream/10">
                        <button
                          type="button"
                          aria-expanded={expanded}
                          onClick={() => setMobileExpanded(expanded ? null : item.label)}
                          className="w-full flex items-center justify-between py-3 font-serif text-2xl text-alabaster cursor-pointer"
                        >
                          <span>{item.label}</span>
                          <ChevronDown className={`w-4 h-4 text-champagne transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
                        </button>
                        {expanded && (
                          <ul className="pb-3 pl-3 space-y-2 border-l border-brass/40 ml-1 mb-2">
                            {item.children.map((sub) => (
                              <li key={sub.href}>
                                <Link href={sub.href} onClick={closeDrawer} className="block py-1 text-[13px] text-alabaster/85 hover:text-champagne">
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }
                  return (
                    <li key={item.href} className="border-b border-cream/10">
                      <Link href={item.href} onClick={closeDrawer} className="block py-3 font-serif text-2xl text-alabaster hover:text-champagne">
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link href={ROUTES.admin} onClick={closeDrawer} className="block py-3 font-serif text-2xl text-champagne">
                    Admin Dashboard Demo
                  </Link>
                </li>
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-cream/15 space-y-3" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
              <Link
                href={ROUTES.booking}
                onClick={closeDrawer}
                className="flex items-center justify-center gap-2 w-full px-5 py-3.5 bg-brass text-cream text-[11px] font-medium uppercase tracking-[0.2em] rounded-[2px] min-h-[48px]"
              >
                Book Stay (Demo)
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <p className="text-[10px] text-center uppercase tracking-[0.16em] text-alabaster/55">
                {BRAND.agency.credit}
              </p>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}

