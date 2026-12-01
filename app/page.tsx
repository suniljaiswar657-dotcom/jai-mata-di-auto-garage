"use client";

import { useEffect, useState } from "react";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Bike, Check,
  CheckCircle2, ChevronRight, Gauge, Menu, ShieldCheck, Sparkles, Wrench, X, Zap
} from "lucide-react";

type Role = "Owner" | "Mechanic" | "Customer";
type BookingStatus = "New" | "In progress" | "Completed";
type BookingRecord = { booking_code: string; customer_name: string; phone: string; bike_model: string; service_required: string; notes: string; created_at: string; status: BookingStatus };
const STORAGE_KEY = "jmd-garage-bookings-v3";

const services = [
  { number: "01", title: "Periodic servicing", detail: "Routine maintenance, oil checks and complete vehicle inspection.", icon: Gauge },
  { number: "02", title: "Engine & performance", detail: "Engine diagnostics, repair support and performance checks.", icon: Zap },
  { number: "03", title: "Brakes, tyres & safety", detail: "Brake inspection, tyre work and essential safety checks.", icon: ShieldCheck },
  { number: "04", title: "Electrical & battery", detail: "Electrical diagnosis, battery checks and lighting issues.", icon: Sparkles }
];

const roleCopy: Record<Role, { eyebrow: string; title: string; description: string; points: string[] }> = {
  Owner: {
    eyebrow: "OWNER COMMAND",
    title: "See the whole workshop.",
    description: "A central view for bookings, bays, team workload, service revenue and stock movement.",
    points: ["Daily workshop overview", "Mechanic and bay allocation", "Estimates, invoices and inventory"]
  },
  Mechanic: {
    eyebrow: "MECHANIC WORKSPACE",
    title: "Know the next job.",
    description: "A focused workbench for assigned bikes, inspection steps, parts used and job progress.",
    points: ["Assigned service jobs", "Inspection and repair checklist", "Job progress and parts notes"]
  },
  Customer: {
    eyebrow: "CUSTOMER SERVICE",
    title: "Your bike, clearly tracked.",
    description: "Request a service and keep your booking reference for follow-up with the garage.",
    points: ["Service request submission", "Booking reference", "Clear service communication"]
  }
};

export default function Home() {
  const [role, setRole] = useState<Role>("Owner");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [bikeModel, setBikeModel] = useState("");
  const [service, setService] = useState("Periodic servicing");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bookingCode, setBookingCode] = useState("");
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as BookingRecord[];
        if (Array.isArray(parsed)) setBookings(parsed);
      }
    } catch {
      setBookings([]);
    }
    setStorageReady(true);
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      setError("Browser storage is unavailable. This request may not remain after you close the page.");
    }
  }, [bookings, storageReady]);

  function submitBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!consent) {
      setError("Please confirm that you agree to save these details on this device.");
      return;
    }
    const digits = phone.replace(/\\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      setError("Please enter a valid phone number.");
      return;
    }
    setLoading(true);
    const booking: BookingRecord = {
      booking_code: "JMD-" + Date.now().toString().slice(-8),
      customer_name: customerName.trim(),
      phone: phone.trim(),
      bike_model: bikeModel.trim(),
      service_required: service,
      notes: notes.trim(),
      created_at: new Date().toLocaleString("en-IN"),
      status: "New"
    };
    setBookings((current) => [booking, ...current]);
    setBookingCode(booking.booking_code);
    setLoading(false);
  }

  function updateBookingStatus(code: string, status: BookingStatus) {
    setBookings((current) => current.map((booking) => booking.booking_code === code ? { ...booking, status } : booking));
  }

  function closeBooking() {
    setBookingOpen(false);
    setBookingCode("");
    setError("");
    setCustomerName("");
    setPhone("");
    setBikeModel("");
    setNotes("");
    setConsent(false);
  }

  const activeRole = roleCopy[role];
  const newCount = bookings.filter((booking) => booking.status === "New").length;
  const activeCount = bookings.filter((booking) => booking.status === "In progress").length;
  const completedCount = bookings.filter((booking) => booking.status === "Completed").length;

  return (
    <main className="min-h-screen overflow-hidden bg-[#08090b] text-white">
      <header className="site-header sticky top-0 z-40 border-b border-white/[.08] bg-[#08090b]/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Jai Mata Di Auto Garage home">
            <span className="brand-mark"><Wrench size={21} strokeWidth={2.2} /></span>
            <span className="leading-tight">
              <span className="block text-[13px] font-black tracking-[.16em]">JAI MATA DI</span>
              <span className="mt-1 block text-[9px] font-semibold tracking-[.28em] text-[#a1a1aa]">AUTO GARAGE</span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-[13px] font-medium text-zinc-400 md:flex">
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#workshop">Workshop OS</a>
            <a className="nav-link" href="#process">How it works</a>
          </nav>
          <div className="hidden md:block">
            <button onClick={() => setBookingOpen(true)} className="button-primary">Book a service <ArrowUpRight size={16} /></button>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-xl border border-white/10 p-2.5 text-zinc-300 md:hidden" aria-label="Toggle navigation">
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        {menuOpen && <nav className="flex flex-col gap-4 border-t border-white/10 px-5 py-5 text-sm text-zinc-300 md:hidden">
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#workshop" onClick={() => setMenuOpen(false)}>Workshop OS</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>How it works</a>
          <button onClick={() => { setMenuOpen(false); setBookingOpen(true); }} className="button-primary w-full">Book a service <ArrowUpRight size={16} /></button>
        </nav>}
      </header>

      <section id="top" className="hero-section relative">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:pt-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-28 lg:pt-24">
          <div className="relative z-10">
            <div className="eyebrow"><span className="eyebrow-dot" /> MOTORCYCLE CARE · WORKSHOP INTELLIGENCE</div>
            <h1 className="hero-title mt-7">
              Built for the<br />
              <span className="text-gradient">ride ahead.</span>
            </h1>
            <p className="mt-7 max-w-xl text-[15px] leading-8 text-zinc-400 sm:text-base">
              Thoughtful motorcycle servicing. Clear communication. A smarter workshop experience — from your first enquiry to the final inspection.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => setBookingOpen(true)} className="button-primary button-large">Request a service <ArrowUpRight size={18} /></button>
              <a href="#services" className="button-secondary button-large">Explore services <ArrowDownRight size={17} /></a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/10 pt-7">
              <div><p className="text-2xl font-black tracking-tight">04<span className="text-[#d7a75b]">+</span></p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-zinc-500">Service bays</p></div>
              <div className="h-9 w-px bg-white/10" />
              <div><p className="text-2xl font-black tracking-tight">04<span className="text-[#d7a75b]">+</span></p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-zinc-500">Mechanics</p></div>
              <div className="h-9 w-px bg-white/10" />
              <div><p className="text-2xl font-black tracking-tight">20<span className="text-[#d7a75b]">+</span></p><p className="mt-1 text-[10px] uppercase tracking-[.17em] text-zinc-500">Daily service target</p></div>
            </div>
          </div>

          <div className="hero-visual relative mx-auto w-full max-w-[590px]">
            <div className="visual-topline"><span>JMD / WORKSHOP SERIES</span><span>01 — 04</span></div>
            <div className="bike-stage">
              <div className="stage-orbit orbit-a" />
              <div className="stage-orbit orbit-b" />
              <div className="stage-light" />
              <div className="stage-number">JMD<span> / 01</span></div>
              <div className="bike-icon-wrap"><Bike size={196} strokeWidth={1.05} /></div>
              <div className="stage-caption"><span className="caption-line" /><span>PRECISION · CARE · PERFORMANCE</span></div>
              <div className="stage-bottom"><span>ENGINEERED FOR EVERYDAY RIDES</span><span><ArrowUpRight size={17} /></span></div>
            </div>
            <div className="visual-foot"><span>JAI MATA DI AUTO GARAGE</span><span>EST. WORKSHOP SYSTEM</span></div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="section-heading flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="section-kicker">01 / WHAT WE DO</p><h2 className="section-title mt-4">Care that keeps<br /><span className="text-zinc-500">you moving.</span></h2></div>
          <p className="max-w-md pb-1 text-sm leading-7 text-zinc-500">From routine upkeep to focused repairs, start with a service request. The workshop can inspect the bike and confirm the right work before anything proceeds.</p>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((item) => {
            const Icon = item.icon;
            return <article key={item.number} className="service-card group">
              <div className="flex items-start justify-between"><span className="text-[11px] font-bold tracking-[.18em] text-[#d7a75b]">{item.number}</span><span className="service-icon"><Icon size={20} /></span></div>
              <h3 className="mt-12 text-xl font-bold tracking-tight">{item.title}</h3>
              <p className="mt-3 min-h-[72px] text-[13px] leading-6 text-zinc-500">{item.detail}</p>
              <button onClick={() => { setService(item.title); setBookingOpen(true); }} className="mt-7 inline-flex items-center gap-2 text-xs font-bold text-zinc-300 transition group-hover:text-[#e6bd7b]">Request this service <ArrowUpRight size={15} /></button>
            </article>;
          })}
        </div>
        <p className="mt-5 text-[11px] text-zinc-600">Service availability and final pricing are confirmed by the garage after inspection. Prices are not published yet.</p>
      </section>

      <section id="workshop" className="workshop-section border-y border-white/[.07]">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <div><p className="section-kicker">02 / WORKSHOP OS</p><h2 className="section-title mt-4">One workshop.<br /><span className="text-gradient">One clear view.</span></h2><p className="mt-6 max-w-lg text-sm leading-7 text-zinc-500">The garage workspace is being built around the real flow of a motorcycle workshop — enquiries, bike intake, mechanic allocation, inspection, parts and delivery.</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {(["Owner", "Mechanic", "Customer"] as Role[]).map((item) => <button key={item} onClick={() => setRole(item)} className={role === item ? "role-tab role-tab-active" : "role-tab"}>{item}</button>)}
              </div>
            </div>
            <div className="os-panel">
              <div className="os-panel-head"><div className="flex items-center gap-2"><span className="os-live-dot" /><span className="text-[10px] font-bold tracking-[.2em] text-zinc-300">{activeRole.eyebrow}</span></div><span className="text-[10px] tracking-[.15em] text-zinc-600">JMD / OS</span></div>
              <div className="p-6 sm:p-8">
                <p className="text-[10px] font-bold tracking-[.2em] text-[#d7a75b]">WORKSPACE CONCEPT</p>
                <h3 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">{activeRole.title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-zinc-500">{activeRole.description}</p>
                <div className="mt-8 space-y-3">
                  {activeRole.points.map((point) => <div key={point} className="flex items-center gap-3 border-b border-white/[.07] pb-3 text-sm text-zinc-300"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#d7a75b]/10 text-[#d7a75b]"><Check size={13} /></span>{point}</div>)}
                </div>
                {(role === "Owner" || role === "Mechanic") && <div className="mt-8 rounded-xl border border-white/10 bg-black/20 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold text-white">Local service queue</p><p className="mt-1 text-[10px] text-zinc-500">{bookings.length} requests · {newCount} new · {activeCount} in progress · {completedCount} completed</p></div><button onClick={() => setBookingOpen(true)} className="text-xs font-bold text-[#e6bd7b]">Add request +</button></div>
                  {bookings.length === 0 ? <p className="mt-4 text-xs text-zinc-500">No requests saved on this device yet.</p> : <div className="mt-4 space-y-2">{bookings.slice(0, 8).map((booking) => <div key={booking.booking_code} className="flex flex-col gap-2 rounded-lg border border-white/[.07] bg-white/[.025] p-3 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-[10px] font-bold text-[#e6bd7b]">{booking.booking_code} <span className="ml-2 text-zinc-500">{booking.status}</span></p><p className="mt-1 text-xs font-semibold text-zinc-200">{booking.customer_name} · {booking.bike_model}</p><p className="mt-1 text-[10px] text-zinc-500">{booking.service_required} · {booking.phone}</p></div><label className="text-[9px] text-zinc-500">UPDATE STATUS<select value={booking.status} onChange={(e) => updateBookingStatus(booking.booking_code, e.target.value as BookingStatus)} className="mt-1 block rounded-md border border-white/10 bg-[#17191c] px-2 py-2 text-[10px] text-white"><option>New</option><option>In progress</option><option>Completed</option></select></label></div>)}</div>}
                </div>}
                <div className="mt-8 rounded-xl border border-[#d7a75b]/15 bg-[#d7a75b]/[.05] p-4">
                  <div className="flex items-center gap-2 text-[#e6bd7b]"><ShieldCheck size={16} /><span className="text-xs font-bold">Access control is being built</span></div>
                  <p className="mt-2 text-xs leading-5 text-zinc-500">This is a design preview. Secure staff sign-in and role permissions are not enabled yet; no private customer records are shown here.</p>
                </div>
                {role === "Customer" && <button onClick={() => setBookingOpen(true)} className="button-primary mt-6 w-full">Create service request <ArrowRight size={16} /></button>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <p className="section-kicker">03 / SIMPLE BY DESIGN</p><h2 className="section-title mt-4">From request<br /><span className="text-zinc-500">to road-ready.</span></h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[{n:"01",t:"Send your request",d:"Share your contact, bike model and the service you need."},{n:"02",t:"Garage review",d:"The workshop reviews the request and confirms availability and scope."},{n:"03",t:"Inspect & service",d:"Work begins after inspection and agreement on the required service."}].map((step) => <div key={step.n} className="process-step"><span>{step.n}</span><h3>{step.t}</h3><p>{step.d}</p></div>)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28">
        <div className="final-cta relative overflow-hidden rounded-[2rem] p-7 sm:p-12 lg:p-16">
          <div className="cta-orb" />
          <div className="relative z-10 max-w-2xl"><p className="section-kicker">READY WHEN YOU ARE</p><h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Let's get your bike<br />back to its best.</h2><p className="mt-5 max-w-lg text-sm leading-7 text-zinc-400">Send a service request to create a booking reference. The garage still needs to confirm your appointment.</p><button onClick={() => setBookingOpen(true)} className="button-primary button-large mt-8">Request a service <ArrowUpRight size={18} /></button></div>
          <div className="cta-watermark"><Wrench size={190} strokeWidth={.7} /></div>
        </div>
      </section>

      <footer className="border-t border-white/[.08]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-8 sm:flex-row sm:items-center lg:px-8">
          <div className="flex items-center gap-3"><span className="brand-mark brand-mark-small"><Wrench size={16} /></span><div><p className="text-xs font-black tracking-[.15em]">JAI MATA DI AUTO GARAGE</p><p className="mt-1 text-[10px] text-zinc-600">Motorcycle care · Workshop OS</p></div></div>
          <p className="text-[10px] tracking-[.1em] text-zinc-600">© {new Date().getFullYear()} JAI MATA DI AUTO GARAGE. ALL RIGHTS RESERVED.</p>
          <a href="#top" className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-white">Back to top <ChevronRight size={14} className="-rotate-90" /></a>
        </div>
      </footer>

      {bookingOpen && <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <div className="booking-modal my-6 w-full max-w-xl">
          <div className="flex items-start justify-between border-b border-white/10 p-6 sm:p-8">
            <div><p className="section-kicker">JMD / SERVICE DESK</p><h2 id="booking-title" className="mt-3 text-2xl font-black">Request a service</h2><p className="mt-2 text-xs text-zinc-500">Create a request — not a confirmed appointment.</p></div>
            <button onClick={closeBooking} className="rounded-full border border-white/10 p-2 text-zinc-400 hover:text-white" aria-label="Close booking form"><X size={18} /></button>
          </div>
          {bookingCode ? <div className="p-8 text-center sm:p-10">
            <CheckCircle2 size={46} className="mx-auto text-emerald-400" />
            <p className="mt-5 text-[10px] font-bold tracking-[.2em] text-emerald-300">REQUEST SAVED</p>
            <h3 className="mt-2 text-2xl font-black">Your reference</h3>
            <p className="mt-4 rounded-xl border border-white/10 bg-black/30 px-4 py-4 font-mono text-lg tracking-wider text-[#e6bd7b]">{bookingCode}</p>
            <p className="mt-5 text-xs leading-6 text-zinc-500">Your request is saved only in this browser on this device. The garage has not been notified, and your appointment is not confirmed. Keep this reference for follow-up.</p>
            <button onClick={closeBooking} className="button-primary mt-7 w-full justify-center">Close <Check size={16} /></button>
          </div> : <form onSubmit={submitBooking} className="space-y-4 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="form-label">Your name<input required maxLength={120} value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="form-input" placeholder="Full name" /></label>
              <label className="form-label">Phone number<input required type="tel" inputMode="tel" maxLength={20} value={phone} onChange={(e) => setPhone(e.target.value)} className="form-input" placeholder="10-digit mobile number" /></label>
            </div>
            <label className="form-label">Bike model<input required maxLength={120} value={bikeModel} onChange={(e) => setBikeModel(e.target.value)} className="form-input" placeholder="e.g. Hero Splendor Plus" /></label>
            <label className="form-label">Service required<select value={service} onChange={(e) => setService(e.target.value)} className="form-input"><option>Periodic servicing</option><option>Engine & performance</option><option>Brakes, tyres & safety</option><option>Electrical & battery</option><option>Other inspection</option></select></label>
            <label className="form-label">Additional details <span className="font-normal text-zinc-600">(optional)</span><textarea maxLength={1000} value={notes} onChange={(e) => setNotes(e.target.value)} className="form-input min-h-24 resize-y" placeholder="Describe the issue or preferred time..." /></label>
            <label className="flex items-start gap-3 text-xs leading-5 text-zinc-500"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-[#d7a75b]" /><span>I agree to save these details in this browser on this device for this service request.</span></label>
            {error && <p role="alert" className="rounded-lg border border-red-400/20 bg-red-400/5 px-3 py-2 text-xs text-red-300">{error}</p>}
            <button disabled={loading} type="submit" className="button-primary w-full justify-center disabled:cursor-wait disabled:opacity-60">{loading ? "Saving request..." : "Submit service request"} <ArrowUpRight size={16} /></button>
            <p className="text-center text-[10px] leading-5 text-zinc-600">This demo saves request details only in this browser. No shared database, WhatsApp/SMS notification or appointment confirmation is connected.</p>
          </form>}
        </div>
      </div>}
    </main>
  );
}
