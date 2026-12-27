"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  CalendarCheck,
  BedDouble,
  Inbox,
  Tag,
  Images,
  UtensilsCrossed,
  PartyPopper,
  BarChart3,
  Settings,
  ArrowLeft,
  Menu,
  X,
  Info,
  Plus,
  Lock,
  LogOut,
  Eye,
  EyeOff,
  AlertCircle,
} from "lucide-react";
import { BRAND, ROUTES, formatINR } from "@/data/brand";
import { ROOMS } from "@/data/rooms";
import { PACKAGES } from "@/data/packages";
import { SAMPLE_MENU_ITEMS } from "@/data/dining";
import { GALLERY_ITEMS } from "@/data/gallery";
import {
  SEED_BOOKINGS,
  SEED_ENQUIRIES,
  SEED_EVENTS,
  MONTHLY_REVENUE,
  type DemoBooking,
  type DemoEnquiry,
  type DemoEventReservation,
} from "@/data/admin-seed";

type Tab =
  | "overview"
  | "bookings"
  | "rooms"
  | "enquiries"
  | "packages"
  | "gallery"
  | "menu"
  | "events"
  | "reports"
  | "settings";

const TABS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "bookings", label: "Bookings", icon: CalendarCheck },
  { id: "rooms", label: "Room Inventory", icon: BedDouble },
  { id: "enquiries", label: "Enquiries", icon: Inbox },
  { id: "packages", label: "Packages & Rates", icon: Tag },
  { id: "menu", label: "Dining Menu", icon: UtensilsCrossed },
  { id: "events", label: "Event Halls", icon: PartyPopper },
  { id: "gallery", label: "Gallery & Media", icon: Images },
  { id: "reports", label: "Analytics & Reports", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

const DEMO_AUTH_KEY = "ceyra_admin_demo_auth";
const DEMO_USER = "admin";
const DEMO_PASS = "admin";

export function AdminDashboard() {
  const [authReady, setAuthReady] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(DEMO_AUTH_KEY) === "1") {
        setAuthenticated(true);
      }
    } catch {}
    setAuthReady(true);
  }, []);

  const [tab, setTab] = useState<Tab>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [bookings, setBookings] = useState<DemoBooking[]>(SEED_BOOKINGS);
  const [enquiries, setEnquiries] = useState<DemoEnquiry[]>(SEED_ENQUIRIES);
  const [events, setEvents] = useState<DemoEventReservation[]>(SEED_EVENTS);
  const [inventory, setInventory] = useState(() =>
    ROOMS.map((r) => ({ slug: r.slug, name: r.name, total: r.totalUnits, available: r.availableUnitsSample, rate: r.nightlyRate }))
  );
  const [packages, setPackages] = useState(() =>
    PACKAGES.map((p) => ({ ...p }))
  );
  const [menu, setMenu] = useState(() => SAMPLE_MENU_ITEMS.map((m) => ({ ...m })));
  const [newDish, setNewDish] = useState("");
  const [resortTitle, setResortTitle] = useState<string>(BRAND.fullName);
  const [toast, setToast] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 2600);
  };

  const totalRev = MONTHLY_REVENUE.reduce((s, m) => s + m.revenue, 0);
  const avgOcc = Math.round(MONTHLY_REVENUE.reduce((s, m) => s + m.occupancy, 0) / MONTHLY_REVENUE.length);
  const confirmedBookings = bookings.filter((b) => b.status === "Confirmed" || b.status === "Checked In").length;
  const openEnquiries = enquiries.filter((e) => e.status === "New" || e.status === "Contacted").length;
  const maxRev = Math.max(...MONTHLY_REVENUE.map((m) => m.revenue));

  const cycleBookingStatus = (ref: string) => {
    const order: DemoBooking["status"][] = ["Pending", "Confirmed", "Checked In", "Cancelled"];
    setBookings((prev) =>
      prev.map((b) => (b.ref === ref ? { ...b, status: order[(order.indexOf(b.status) + 1) % order.length] } : b))
    );
    notify(`Updated demo status for ${ref}`);
  };

  const cycleEnquiryStatus = (id: string) => {
    const order: DemoEnquiry["status"][] = ["New", "Contacted", "Quoted", "Closed"];
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: order[(order.indexOf(e.status) + 1) % order.length] } : e))
    );
    notify(`Updated demo enquiry ${id}`);
  };

  const adjustRoom = (slug: string, delta: number) => {
    setInventory((prev) =>
      prev.map((r) =>
        r.slug === slug ? { ...r, available: Math.max(0, Math.min(r.total, r.available + delta)) } : r
      )
    );
  };

  const addSampleDish = () => {
    if (!newDish.trim()) return;
    setMenu((prev) => [
      {
        id: `m-${Date.now()}`,
        venue: "Saffron & Salt",
        category: "Coastal Main",
        name: newDish.trim(),
        description: "Seasonal chef addition added via local demo admin.",
        price: 920,
        dietary: "Veg",
        featured: true,
      },
      ...prev,
    ]);
    setNewDish("");
    notify("Added sample menu item locally");
  };

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      Confirmed: "bg-[#e7f3ed] text-success",
      "Checked In": "bg-[#e2eef5] text-lagoon",
      Pending: "bg-[#fcf3e1] text-brass-dark",
      Cancelled: "bg-[#fbe9e9] text-danger",
      New: "bg-[#fcf3e1] text-brass-dark",
      Contacted: "bg-[#e2eef5] text-lagoon",
      Quoted: "bg-[#e7f3ed] text-success",
      Closed: "bg-limestone text-driftwood",
      Hold: "bg-[#fcf3e1] text-brass-dark",
      "Proposal Sent": "bg-[#e2eef5] text-lagoon",
    };
    return map[status] || "bg-limestone text-ink";
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === DEMO_USER && password === DEMO_PASS) {
      setAuthError("");
      setAuthenticated(true);
      try {
        window.sessionStorage.setItem(DEMO_AUTH_KEY, "1");
      } catch {}
    } else {
      setAuthError("Invalid demo credentials. Use username \"admin\" and password \"admin\".");
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setUsername("");
    setPassword("");
    setAuthError("");
    setMobileOpen(false);
    try {
      window.sessionStorage.removeItem(DEMO_AUTH_KEY);
    } catch {}
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-lagoon-deep flex items-center justify-center p-6">
        <p className="text-[12px] uppercase tracking-[0.22em] text-champagne">Loading Admin Console…</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-[100svh] bg-lagoon-deep flex items-center justify-center px-5 py-4 sm:py-6 relative overflow-hidden">
        <Image
          src="/images/resort-hero.jpg"
          alt="Ceyra Bay horizon pool at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-20 pointer-events-none"
        />
        <div className="relative z-10 w-full max-w-md bg-cream border border-limestone-dark rounded-[2px] shadow-2xl p-5 sm:p-7 space-y-4">
          <div className="text-center space-y-1.5">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-lagoon text-champagne mx-auto">
              <Lock className="w-4 h-4" aria-hidden="true" />
            </div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-brass-dark font-medium pt-0.5">
              {BRAND.name} · ZyraForge Portfolio
            </p>
            <h1 className="font-serif text-3xl text-lagoon-deep leading-tight">Admin Demo Login</h1>
            <p className="text-[12.5px] text-driftwood leading-snug">
              Sign in with the predefined demonstration credentials to preview the simulated console.
            </p>
          </div>

          <div className="bg-limestone/70 border border-brass/35 rounded-[2px] px-3.5 py-2.5 text-[12px] text-lagoon-deep flex items-center justify-between gap-3">
            <div>
              <p className="uppercase tracking-[0.14em] text-[10px] text-brass-dark font-semibold">Predefined Demo Credentials</p>
              <p className="mt-0.5 font-mono text-[12px]">
                user: <strong>admin</strong> &nbsp;|&nbsp; pass: <strong>admin</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setUsername(DEMO_USER);
                setPassword(DEMO_PASS);
                setAuthError("");
              }}
              className="px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] font-medium bg-lagoon text-cream rounded-[2px] hover:bg-canopy transition-colors shrink-0 cursor-pointer"
            >
              Autofill
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-3">
            <div>
              <label htmlFor="admin-user" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">
                Username
              </label>
              <input
                id="admin-user"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setAuthError("");
                }}
                placeholder="admin"
                className="resort-input"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-pass"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setAuthError("");
                  }}
                  placeholder="admin"
                  className="resort-input pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-driftwood hover:text-lagoon-deep cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p role="alert" className="flex items-start gap-2 text-[12px] text-danger bg-[#fbe9e9] border border-danger/20 rounded-[2px] p-3">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{authError}</span>
              </p>
            )}

            <button
              type="submit"
              className="w-full px-6 py-3.5 bg-brass text-cream text-[11px] font-medium uppercase tracking-[0.2em] rounded-[2px] hover:bg-brass-dark transition-colors min-h-[46px] cursor-pointer"
            >
              Sign In to Admin Demo
            </button>
          </form>

          <div className="pt-3 border-t border-limestone-dark/60 space-y-2 text-center">
            <p className="text-[11px] text-driftwood leading-relaxed">
              Simulated client-side gate for portfolio demo only — production deployments use server-side RBAC authentication.
            </p>
            <Link
              href={ROUTES.home}
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-lagoon-deep hover:text-brass-dark font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f1ea] flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-lagoon-deep text-alabaster shrink-0 border-r border-cream/10">
        <div className="p-6 border-b border-cream/10">
          <p className="font-serif text-2xl text-cream leading-none">{BRAND.name}</p>
          <p className="text-[10px] uppercase tracking-[0.22em] text-champagne mt-1.5">Admin Demo · ZyraForge</p>
        </div>
        <nav aria-label="Admin navigation" className="flex-1 p-3 space-y-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-[13px] rounded-[2px] transition-colors cursor-pointer ${
                tab === id ? "bg-brass text-cream font-medium" : "text-alabaster/78 hover:bg-cream/8 hover:text-cream"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-cream/10 space-y-3">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-alabaster/75 hover:text-cream transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            Sign Out (Lock)
          </button>
          <Link href={ROUTES.home} className="flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-champagne hover:text-cream">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 bg-lagoon-deep text-alabaster flex flex-col p-4">
            <div className="flex items-center justify-between pb-4 border-b border-cream/10">
              <span className="font-serif text-2xl text-cream">{BRAND.name}</span>
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close admin menu" className="p-1.5 text-alabaster">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 space-y-1 flex-1 overflow-y-auto">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => { setTab(id); setMobileOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-[13px] rounded-[2px] ${
                    tab === id ? "bg-brass text-cream" : "text-alabaster/80"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <div className="pt-3 border-t border-cream/10 space-y-2.5">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full text-[12px] text-alabaster/80 flex items-center gap-2 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out (Lock)
              </button>
              <Link href={ROUTES.home} className="text-[12px] text-champagne flex items-center gap-2">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Website
              </Link>
            </div>
          </div>
          <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-cream border-b border-limestone-dark/70 px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setMobileOpen(true)} aria-label="Open admin menu" className="lg:hidden p-2 border border-limestone-dark rounded-[2px] text-lagoon-deep">
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-brass-dark font-medium">Simulated Hospitality Console</p>
              <h1 className="font-serif text-2xl sm:text-3xl text-lagoon-deep leading-none">
                {TABS.find((t) => t.id === tab)?.label}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {toast && <span role="status" className="hidden sm:inline-block text-[12px] px-3 py-1 bg-[#e7f3ed] text-success rounded-[2px] font-medium">{toast}</span>}
            <Link href={ROUTES.home} className="text-[11px] uppercase tracking-[0.18em] text-lagoon-deep hover:text-brass-dark font-medium hidden sm:inline-block">
              View Public Site
            </Link>
          </div>
        </header>

        <div className="p-5 sm:p-8 space-y-6 flex-1">
          <div className="flex items-start gap-2.5 bg-limestone/70 border border-limestone-dark/70 p-3.5 rounded-[2px] text-[12px] text-driftwood">
            <Info className="w-4 h-4 text-brass-dark shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Demo Mode:</strong> All metrics, bookings, enquiries, and edits run strictly in local React state using fictional data — no backend database, payment processor, or auth server is connected.
            </span>
          </div>

          {(tab === "overview" || tab === "reports") && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { label: "6-Month Sample Revenue", value: formatINR(totalRev), sub: "Simulated INR" },
                  { label: "Average Occupancy", value: `${avgOcc}%`, sub: "Jul – Dec Sample" },
                  { label: "Active Bookings", value: `${confirmedBookings}`, sub: `${bookings.length} total records` },
                  { label: "Open Enquiries", value: `${openEnquiries}`, sub: "Awaiting quote / call" },
                ].map((kpi) => (
                  <div key={kpi.label} className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-driftwood font-medium">{kpi.label}</p>
                    <p className="font-serif text-3xl sm:text-4xl text-lagoon-deep mt-2">{kpi.value}</p>
                    <p className="text-[12px] text-brass-dark mt-1">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <div className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6">
                  <h2 className="font-serif text-2xl text-lagoon-deep mb-5">Sample Monthly Revenue (INR)</h2>
                  <div className="flex items-end gap-3 h-52">
                    {MONTHLY_REVENUE.map((m) => (
                      <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                        <span className="text-[10px] text-driftwood">{(m.revenue / 100000).toFixed(1)}L</span>
                        <div className="w-full bg-limestone rounded-t-[2px] flex items-end h-36 overflow-hidden">
                          <div className="w-full bg-lagoon rounded-t-[2px] transition-all" style={{ height: `${(m.revenue / maxRev) * 100}%` }} />
                        </div>
                        <span className="text-[11px] font-medium text-ink">{m.month}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6">
                  <h2 className="font-serif text-2xl text-lagoon-deep mb-5">Occupancy Trend (%)</h2>
                  <div className="space-y-4">
                    {MONTHLY_REVENUE.map((m) => (
                      <div key={m.month} className="space-y-1">
                        <div className="flex justify-between text-[12px]">
                          <span className="font-medium text-ink">{m.month}</span>
                          <span className="text-driftwood">{m.occupancy}% occupied</span>
                        </div>
                        <div className="h-2.5 bg-limestone rounded-full overflow-hidden">
                          <div className="h-full bg-brass rounded-full" style={{ width: `${m.occupancy}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {tab === "bookings" && (
            <div className="bg-cream border border-limestone-dark/70 rounded-[2px] overflow-x-auto">
              <table className="w-full min-w-[780px] text-left border-collapse">
                <thead>
                  <tr className="bg-lagoon text-cream text-[10px] uppercase tracking-[0.18em]">
                    <th className="py-3.5 px-4 font-medium">Reference</th>
                    <th className="py-3.5 px-4 font-medium">Guest</th>
                    <th className="py-3.5 px-4 font-medium">Room</th>
                    <th className="py-3.5 px-4 font-medium">Stay</th>
                    <th className="py-3.5 px-4 font-medium">Total</th>
                    <th className="py-3.5 px-4 font-medium">Status (click to cycle)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-limestone-dark/50 text-[13px]">
                  {bookings.map((b) => (
                    <tr key={b.ref} className="hover:bg-alabaster/60">
                      <td className="py-3.5 px-4 font-mono text-[12px] text-lagoon-deep">{b.ref}</td>
                      <td className="py-3.5 px-4 font-medium">{b.guestName}</td>
                      <td className="py-3.5 px-4 text-driftwood">{b.roomName}</td>
                      <td className="py-3.5 px-4 text-driftwood">{b.checkIn} → {b.checkOut}</td>
                      <td className="py-3.5 px-4 font-medium">{formatINR(b.total)}</td>
                      <td className="py-3.5 px-4">
                        <button type="button" onClick={() => cycleBookingStatus(b.ref)} className={`px-2.5 py-1 rounded-[2px] text-[11px] uppercase tracking-[0.1em] font-medium cursor-pointer ${statusBadge(b.status)}`}>
                          {b.status}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "rooms" && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {inventory.map((r) => (
                <div key={r.slug} className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6 space-y-4">
                  <div>
                    <h2 className="font-serif text-2xl text-lagoon-deep">{r.name}</h2>
                    <p className="text-[13px] text-brass-dark font-medium mt-0.5">{formatINR(r.rate)} / night</p>
                  </div>
                  <div className="flex items-center justify-between bg-alabaster px-4 py-3 border border-limestone-dark/50 rounded-[2px]">
                    <span className="text-[12px] uppercase tracking-[0.14em] text-driftwood">Open Units</span>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => adjustRoom(r.slug, -1)} className="w-8 h-8 border border-limestone-dark rounded-[2px] hover:bg-limestone cursor-pointer">−</button>
                      <span className="font-medium text-lagoon-deep min-w-[44px] text-center">{r.available} / {r.total}</span>
                      <button type="button" onClick={() => adjustRoom(r.slug, 1)} className="w-8 h-8 border border-limestone-dark rounded-[2px] hover:bg-limestone cursor-pointer">+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "enquiries" && (
            <div className="bg-cream border border-limestone-dark/70 rounded-[2px] overflow-x-auto">
              <table className="w-full min-w-[740px] text-left border-collapse">
                <thead>
                  <tr className="bg-lagoon text-cream text-[10px] uppercase tracking-[0.18em]">
                    <th className="py-3.5 px-4 font-medium">ID</th>
                    <th className="py-3.5 px-4 font-medium">Name</th>
                    <th className="py-3.5 px-4 font-medium">Type</th>
                    <th className="py-3.5 px-4 font-medium">Event Date</th>
                    <th className="py-3.5 px-4 font-medium">Summary</th>
                    <th className="py-3.5 px-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-limestone-dark/50 text-[13px]">
                  {enquiries.map((e) => (
                    <tr key={e.id}>
                      <td className="py-3.5 px-4 font-mono text-[12px]">{e.id}</td>
                      <td className="py-3.5 px-4 font-medium">{e.name}</td>
                      <td className="py-3.5 px-4">{e.category}</td>
                      <td className="py-3.5 px-4 text-driftwood">{e.date} ({e.guests} pax)</td>
                      <td className="py-3.5 px-4 text-driftwood max-w-xs">{e.summary}</td>
                      <td className="py-3.5 px-4">
                        <button type="button" onClick={() => cycleEnquiryStatus(e.id)} className={`px-2.5 py-1 rounded-[2px] text-[11px] uppercase tracking-[0.1em] font-medium cursor-pointer ${statusBadge(e.status)}`}>
                          {e.status}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === "packages" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {packages.map((p) => (
                <div key={p.id} className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6 space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <h2 className="font-serif text-2xl text-lagoon-deep">{p.name}</h2>
                    <span className="text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 bg-limestone text-lagoon-deep rounded-[2px]">{p.badge}</span>
                  </div>
                  <p className="text-[13px] text-driftwood">{p.summary}</p>
                  <div className="flex items-center gap-3 pt-2">
                    <label className="text-[11px] uppercase tracking-[0.14em] text-driftwood">Stay Add-On Fee (INR):</label>
                    <input
                      type="number"
                      value={p.priceModifierPerStay}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 0;
                        setPackages((prev) => prev.map((x) => (x.id === p.id ? { ...x, priceModifierPerStay: val } : x)));
                      }}
                      className="resort-input max-w-[140px] py-1.5 min-h-[38px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "menu" && (
            <div className="space-y-4">
              <div className="bg-cream border border-limestone-dark/70 rounded-[2px] p-5 flex flex-wrap gap-3 items-center">
                <input
                  type="text"
                  value={newDish}
                  onChange={(e) => setNewDish(e.target.value)}
                  placeholder="Add sample dish name..."
                  className="resort-input max-w-sm"
                />
                <button type="button" onClick={addSampleDish} className="inline-flex items-center gap-2 px-5 py-3 bg-lagoon text-cream text-[11px] uppercase tracking-[0.18em] rounded-[2px] cursor-pointer min-h-[48px]">
                  <Plus className="w-4 h-4" /> Add Dish
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {menu.map((m) => (
                  <div key={m.id} className="bg-cream border border-limestone-dark/70 rounded-[2px] p-5 space-y-2">
                    <div className="flex justify-between text-[10px] uppercase tracking-[0.16em] text-brass-dark font-medium">
                      <span>{m.venue}</span><span>{m.dietary}</span>
                    </div>
                    <h3 className="font-serif text-xl text-lagoon-deep">{m.name}</h3>
                    <p className="text-[12px] text-driftwood">{m.description}</p>
                    <p className="text-[13px] font-medium text-lagoon-deep pt-1">{formatINR(m.price)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "events" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {events.map((ev) => (
                <div key={ev.id} className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6 space-y-2">
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-brass-dark font-medium">{ev.type}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const ord: DemoEventReservation["status"][] = ["Hold", "Proposal Sent", "Confirmed"];
                        setEvents((prev) => prev.map((x) => (x.id === ev.id ? { ...x, status: ord[(ord.indexOf(x.status) + 1) % ord.length] } : x)));
                      }}
                      className={`px-2.5 py-1 rounded-[2px] text-[10px] uppercase tracking-[0.14em] font-medium cursor-pointer ${statusBadge(ev.status)}`}
                    >
                      {ev.status}
                    </button>
                  </div>
                  <h2 className="font-serif text-2xl text-lagoon-deep">{ev.title}</h2>
                  <p className="text-[13px] text-driftwood">{ev.venue} · {ev.date} · {ev.guests} guests</p>
                </div>
              ))}
            </div>
          )}

          {tab === "gallery" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {GALLERY_ITEMS.slice(0, 12).map((item) => (
                <div key={item.id} className="bg-cream border border-limestone-dark/70 rounded-[2px] overflow-hidden">
                  <div className="relative aspect-[4/3]">
                    <Image src={item.src} alt={item.alt} fill sizes="25vw" className="object-cover" />
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-brass-dark">{item.category}</p>
                    <p className="text-[12px] font-medium text-lagoon-deep truncate">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "settings" && (
            <div className="bg-cream border border-limestone-dark/70 rounded-[2px] p-6 sm:p-8 space-y-5 max-w-2xl">
              <h2 className="font-serif text-3xl text-lagoon-deep">Demo Property Settings</h2>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] font-medium text-lagoon-deep mb-1.5">Display Name</label>
                <input type="text" value={resortTitle} onChange={(e) => setResortTitle(e.target.value)} className="resort-input" />
              </div>
              <div className="border-t border-limestone-dark/50 pt-4 space-y-2 text-[13px] text-driftwood">
                <p className="font-medium text-lagoon-deep">Simulated vs. Production Backend Checklist</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Simulated here:</strong> Local React state CRUD, sample availability, receipt download, charts.</li>
                  <li><strong>Production integration ready:</strong> PostgreSQL / Firestore, Stripe / Razorpay checkout, role-based Auth, transactional email, real channel-manager sync.</li>
                </ul>
              </div>
              <button type="button" onClick={() => notify("Settings saved locally (demo only)")} className="px-6 py-3 bg-lagoon text-cream text-[11px] uppercase tracking-[0.2em] rounded-[2px] cursor-pointer">
                Save Demo Settings
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

