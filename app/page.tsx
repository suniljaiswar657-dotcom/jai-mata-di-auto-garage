"use client";

import { useState } from "react";
import {
  Activity, ArrowUpRight, Bike, Bot, CalendarDays, CheckCircle2,
  ClipboardList, Clock3, Gauge, Menu, MessageCircle, Package,
  Phone, ShieldCheck, Sparkles, Users, Wrench, X
} from "lucide-react";

type Role = "Owner" | "Mechanic" | "Customer";
type BookingStatus = "New" | "In progress" | "Completed";
type Booking = {
  id: string;
  customerName: string;
  phone: string;
  bikeModel: string;
  service: string;
  createdAt: string;
  status: BookingStatus;
};

const roleDetails: Record<Role, { title: string; description: string }> = {
  Owner: { title: "Owner Command Center", description: "Garage operations, team workload and business overview." },
  Mechanic: { title: "Mechanic Workspace", description: "Assigned jobs, service progress and daily work queue." },
  Customer: { title: "Customer Service Desk", description: "Request a booking and keep track of your bike service." }
};

const metrics = [
  { label: "Today's service target", value: "20+", note: "Daily workshop goal", icon: Bike },
  { label: "Service bays", value: "04+", note: "Workshop capacity", icon: Gauge },
  { label: "Team workspace", value: "04+", note: "Mechanic-ready design", icon: Users },
  { label: "AI operations", value: "Ready to build", note: "Automation foundation", icon: Bot }
];

const modules = [
  { name: "Bookings & Enquiries", detail: "Capture customer requests and service slots", icon: CalendarDays, tag: "Core" },
  { name: "Workshop Jobs", detail: "Track bike intake, assigned mechanic and status", icon: Wrench, tag: "Core" },
  { name: "Customer Records", detail: "Maintain customer and vehicle service history", icon: Users, tag: "Core" },
  { name: "Billing & Estimates", detail: "Prepare transparent job estimates and invoices", icon: ClipboardList, tag: "Planned" },
  { name: "Parts & Inventory", detail: "Monitor stock levels and parts usage", icon: Package, tag: "Planned" },
  { name: "AI Garage Assistant", detail: "Assist with enquiries, summaries and operations", icon: Sparkles, tag: "Planned" }
];

export default function Home() {
  const [role, setRole] = useState<Role>("Owner");
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [bikeModel, setBikeModel] = useState("");
  const [service, setService] = useState("General servicing");
  const [bookings, setBookings] = useState<Booking[]>([]);

  const current = roleDetails[role];

  function submitBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const booking: Booking = {
      id: `JMD-${Date.now().toString().slice(-6)}`,
      customerName: customerName.trim(),
      phone: phone.trim(),
      bikeModel: bikeModel.trim(),
      service,
      createdAt: new Date().toLocaleString("en-IN"),
      status: "New"
    };
    setBookings((currentBookings) => [booking, ...currentBookings]);
    setSubmitted(true);
  }

  function updateBookingStatus(id: string, status: BookingStatus) {
    setBookings((currentBookings) =>
      currentBookings.map((booking) => booking.id === id ? { ...booking, status } : booking)
    );
  }

  return (
    <main className="min-h-screen grid-pattern">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#080b12]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
              <Wrench size={22} />
            </div>
            <div>
              <p className="text-sm font-black tracking-[.12em] text-white">JAI MATA DI</p>
              <p className="text-[10px] font-semibold tracking-[.24em] text-slate-400">AUTO GARAGE OS</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-3 py-2 text-xs text-cyan-200 sm:flex">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" />
            FOUNDATION ONLINE
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-xl border border-white/10 p-2 text-slate-300 md:hidden" aria-label="Toggle menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
            <a href="#overview" className="hover:text-white">Overview</a>
            <a href="#modules" className="hover:text-white">Modules</a>
            <a href="#workspace" className="hover:text-white">Workspace</a>
            <button onClick={() => setBookingOpen(true)} className="rounded-xl bg-amber-400 px-4 py-2.5 font-bold text-slate-950 transition hover:bg-amber-300">New booking</button>
          </nav>
        </div>
        {menuOpen && <nav className="flex flex-col gap-4 border-t border-white/10 px-5 py-4 text-sm text-slate-300 md:hidden">
          <a href="#overview" onClick={() => setMenuOpen(false)}>Overview</a>
          <a href="#modules" onClick={() => setMenuOpen(false)}>Modules</a>
          <a href="#workspace" onClick={() => setMenuOpen(false)}>Workspace</a>
          <button onClick={() => { setBookingOpen(true); setMenuOpen(false); }} className="rounded-xl bg-amber-400 px-4 py-3 font-bold text-slate-950">New booking</button>
        </nav>}
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <section id="overview" className="relative overflow-hidden rounded-[2rem] border border-cyan-300/15 bg-gradient-to-br from-[#142235] via-[#101827] to-[#11131b] p-6 shadow-glow sm:p-10 lg:p-12">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-cyan-200/10" />
          <div className="absolute -right-5 -top-10 h-52 w-52 rounded-full border border-cyan-200/10" />
          <div className="relative max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1.5 text-xs font-semibold text-amber-200">
              <Sparkles size={14} /> SMART WORKSHOP MANAGEMENT
            </div>
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Your garage.<br /><span className="bg-gradient-to-r from-cyan-200 to-amber-300 bg-clip-text text-transparent">One command center.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              A unified workspace for owners, mechanics and customers — designed to organize motorcycle servicing and prepare the garage for AI-powered operations.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#workspace" className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-200">Open workspace <ArrowUpRight size={17} /></a>
              <button onClick={() => setBookingOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"><CalendarDays size={17} /> Request service</button>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((item) => {
            const Icon = item.icon;
            return <article key={item.label} className="panel rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{item.label}</span>
                <Icon size={19} className="text-cyan-300" />
              </div>
              <p className="mt-4 text-2xl font-black text-white">{item.value}</p>
              <p className="mt-1 text-xs text-slate-500">{item.note}</p>
            </article>;
          })}
        </section>

        <section id="workspace" className="mt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[.2em] text-cyan-300">ROLE-BASED ACCESS FOUNDATION</p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Choose your workspace</h2>
              <p className="mt-2 text-sm text-slate-400">Interactive session preview — authentication and shared storage are not connected yet.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["Owner", "Mechanic", "Customer"] as Role[]).map((item) =>
                <button key={item} onClick={() => setRole(item)} className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${role === item ? "border-cyan-300/50 bg-cyan-300/10 text-cyan-200" : "border-white/10 bg-white/[.03] text-slate-400 hover:text-white"}`}>{item}</button>
              )}
            </div>
          </div>

          <div className="panel mt-5 rounded-3xl p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                  {role === "Owner" ? <ShieldCheck /> : role === "Mechanic" ? <Wrench /> : <Bike />}
                </div>
                <div>
                  <h3 className="text-lg font-bold">{current.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{current.description}</p>
                </div>
              </div>
              <span className="w-fit rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1.5 text-xs text-amber-200">Preview mode</span>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold"><Activity size={16} className="text-cyan-300" /> Operations</div>
                <p className="mt-2 text-xs leading-5 text-slate-400">Service workflow and daily activity panel will be connected in the next implementation phase.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold"><Clock3 size={16} className="text-amber-300" /> Work queue</div>
                <p className="mt-2 text-xs leading-5 text-slate-400">Live bookings, job assignments and status updates are not connected yet.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold"><MessageCircle size={16} className="text-emerald-300" /> Customer contact</div>
                <p className="mt-2 text-xs leading-5 text-slate-400">Phone and WhatsApp workflows will require verified contact and messaging integrations.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="work-queue" className="mt-8">
          <div className="panel rounded-3xl p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold tracking-[.18em] text-cyan-300">LIVE SESSION WORKFLOW</p>
                <h2 className="mt-2 text-xl font-bold">Service work queue</h2>
                <p className="mt-1 text-xs text-slate-400">Requests created in this browser session only. Refreshing the page clears this demo queue.</p>
              </div>
              <span className="w-fit rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs text-cyan-200">{bookings.length} requests</span>
            </div>
            {role === "Customer" ? (
              <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-sm font-semibold">Customer request desk</p>
                <p className="mt-2 text-sm text-slate-400">Use “Request service” to create a sample request. This preview does not transmit your details to the garage.</p>
                <button onClick={() => setBookingOpen(true)} className="mt-4 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950">Create service request</button>
              </div>
            ) : bookings.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-white/15 bg-black/10 p-7 text-center">
                <ClipboardList size={28} className="mx-auto text-slate-500" />
                <p className="mt-3 text-sm font-semibold text-slate-300">No service requests in this session</p>
                <p className="mt-1 text-xs text-slate-500">Create a sample booking to test the workflow.</p>
                <button onClick={() => setBookingOpen(true)} className="mt-4 rounded-xl bg-cyan-300 px-4 py-2.5 text-sm font-bold text-slate-950">Add sample booking</button>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {bookings.map((booking) => (
                  <article key={booking.id} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-cyan-200">{booking.id}</span>
                          <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${booking.status === "Completed" ? "bg-emerald-300/10 text-emerald-200" : booking.status === "In progress" ? "bg-amber-300/10 text-amber-200" : "bg-cyan-300/10 text-cyan-200"}`}>{booking.status}</span>
                        </div>
                        <h3 className="mt-2 font-semibold text-white">{booking.customerName} · {booking.bikeModel}</h3>
                        <p className="mt-1 text-sm text-slate-400">{booking.service} · {booking.phone}</p>
                        <p className="mt-1 text-[11px] text-slate-500">{booking.createdAt}</p>
                      </div>
                      <label className="text-xs text-slate-400">Update job status
                        <select value={booking.status} onChange={(event) => updateBookingStatus(booking.id, event.target.value as BookingStatus)} className="mt-2 block w-full rounded-xl border border-white/10 bg-[#101827] px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-300">
                          <option>New</option><option>In progress</option><option>Completed</option>
                        </select>
                      </label>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="modules" className="mt-12">
          <div className="mb-5">
            <p className="text-xs font-bold tracking-[.2em] text-amber-300">PLATFORM BLUEPRINT</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Garage modules</h2>
            <p className="mt-2 text-sm text-slate-400">Initial module map. Items marked Planned are not implemented or connected yet.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {modules.map((item) => {
              const Icon = item.icon;
              return <article key={item.name} className="panel group rounded-2xl p-5 transition hover:-translate-y-1 hover:border-cyan-300/30">
                <div className="flex items-start justify-between">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-cyan-200"><Icon size={20} /></div>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${item.tag === "Core" ? "bg-cyan-300/10 text-cyan-200" : "bg-white/5 text-slate-400"}`}>{item.tag}</span>
                </div>
                <h3 className="mt-5 font-bold">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.detail}</p>
              </article>;
            })}
          </div>
        </section>

        <section className="mt-12 grid gap-4 lg:grid-cols-[1.3fr_.7fr]">
          <div className="panel rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-cyan-200"><Bot size={19} /><span className="text-xs font-bold tracking-[.18em]">AI AUTOMATION ROADMAP</span></div>
            <h2 className="mt-3 text-2xl font-bold">Automation with control</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">The foundation is designed for future AI assistance in booking triage, job summaries, estimate preparation, stock alerts and business reporting. External messages and financial actions will need approval controls.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Booking assistant", "Job prioritization", "Estimate support", "Stock alerts", "Daily reports"].map((x) => <span key={x} className="rounded-full border border-white/10 bg-white/[.03] px-3 py-2 text-xs text-slate-300">{x}</span>)}
            </div>
          </div>
          <div className="panel rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-amber-200"><Phone size={18} /><span className="text-xs font-bold tracking-[.18em]">CUSTOMER ENQUIRY</span></div>
            <h3 className="mt-3 text-xl font-bold">Need a service?</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">Open a sample service request form. This preview does not send or save the request.</p>
            <button onClick={() => setBookingOpen(true)} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 font-bold text-slate-950 hover:bg-amber-300">Create service request <ArrowUpRight size={16} /></button>
          </div>
        </section>

        <footer className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 py-7 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} JAI MATA DI AUTO GARAGE</p>
          <p>Garage OS · Initial application foundation · Preview build</p>
        </footer>
      </div>

      {bookingOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="booking-title">
        <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#101827] p-6 shadow-2xl sm:p-8">
          <div className="flex items-start justify-between">
            <div><p className="text-xs font-bold tracking-[.18em] text-cyan-300">SAMPLE FORM</p><h2 id="booking-title" className="mt-2 text-2xl font-bold">Service request</h2></div>
            <button onClick={() => { setBookingOpen(false); setSubmitted(false); }} className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white" aria-label="Close"><X size={20} /></button>
          </div>
          {submitted ? <div className="py-8 text-center">
            <CheckCircle2 size={42} className="mx-auto text-emerald-300" />
            <h3 className="mt-4 text-xl font-bold">Form preview completed</h3>
            <p className="mt-2 text-sm text-slate-400">No booking was sent or saved. Backend connection is not implemented.</p>
            <button onClick={() => { setBookingOpen(false); setSubmitted(false); }} className="mt-6 rounded-xl bg-cyan-300 px-5 py-3 font-bold text-slate-950">Close</button>
          </div> : <form onSubmit={submitBooking} className="mt-6 space-y-4">
            <label className="block text-sm text-slate-300">Customer name<input required value={customerName} onChange={(e) => setCustomerName(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-cyan-300" placeholder="Enter name" /></label>
            <label className="block text-sm text-slate-300">Phone number<input required inputMode="tel" pattern="[0-9 +()-]{10,15}" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-cyan-300" placeholder="Enter contact number" /></label>
            <label className="block text-sm text-slate-300">Bike model<input required value={bikeModel} onChange={(e) => setBikeModel(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-cyan-300" placeholder="e.g. Hero Splendor" /></label>
            <label className="block text-sm text-slate-300">Service required<select value={service} onChange={(e) => setService(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none focus:border-cyan-300"><option>General servicing</option><option>Engine repair</option><option>Brake / tyre work</option><option>Electrical issue</option><option>Other inspection</option></select></label>
            <button type="submit" className="w-full rounded-xl bg-cyan-300 px-4 py-3 font-bold text-slate-950 hover:bg-cyan-200">Preview request</button>
            <p className="text-center text-[11px] text-slate-500">Session demo only · No server storage · Do not enter real customer details</p>
          </form>}
        </div>
      </div>}
    </main>
  );
}
