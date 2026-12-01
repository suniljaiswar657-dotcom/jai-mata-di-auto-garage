"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowRight, ArrowUpRight, Bike, CalendarDays, CheckCircle2,
  ClipboardList, Clock3, Gauge, Menu, MessageCircle, Package, Phone,
  ShieldCheck, Sparkles, Users, Wrench, X, Zap, CircleCheck
} from "lucide-react";

type Role = "Owner" | "Mechanic" | "Customer";
type Status = "New" | "In progress" | "Completed";
type Booking = {
  id: string;
  customerName: string;
  phone: string;
  bikeModel: string;
  service: string;
  note: string;
  createdAt: string;
  status: Status;
};

const STORAGE_KEY = "jmd-garage-bookings-v2";

const services = [
  { number: "01", title: "Periodic servicing", description: "Routine maintenance, oil checks and a complete bike health inspection.", icon: Gauge },
  { number: "02", title: "Engine & performance", description: "Engine diagnosis, repair support and performance-related inspection.", icon: Wrench },
  { number: "03", title: "Brakes, tyres & safety", description: "Brake checks, tyre work and essential road-safety inspection.", icon: ShieldCheck },
  { number: "04", title: "Electrical & battery", description: "Battery, lights, wiring and electrical issue diagnosis.", icon: Zap },
];

const roleCopy: Record<Role, { title: string; subtitle: string }> = {
  Owner: { title: "Owner command", subtitle: "See the workshop queue and update job progress on this device." },
  Mechanic: { title: "Mechanic desk", subtitle: "Review incoming jobs and move each service through its status." },
  Customer: { title: "Customer desk", subtitle: "Create a service request and keep its reference number." },
};

export default function Home() {
  const [role, setRole] = useState<Role>("Owner");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [filter, setFilter] = useState<"All" | Status>("All");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [bikeModel, setBikeModel] = useState("");
  const [service, setService] = useState("Periodic servicing");
  const [note, setNote] = useState("");
  const [savedId, setSavedId] = useState("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Booking[];
        if (Array.isArray(parsed)) setBookings(parsed);
      }
    } catch {
      setBookings([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Storage can be disabled or full; the current page session still works.
    }
  }, [bookings, ready]);

  const visibleBookings = useMemo(
    () => bookings.filter((item) => filter === "All" || item.status === filter),
    [bookings, filter]
  );

  const counts = useMemo(() => ({
    total: bookings.length,
    new: bookings.filter((item) => item.status === "New").length,
    active: bookings.filter((item) => item.status === "In progress").length,
    completed: bookings.filter((item) => item.status === "Completed").length,
  }), [bookings]);

  function createBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const booking: Booking = {
      id: "JMD-" + Date.now().toString().slice(-7),
      customerName: customerName.trim(),
      phone: phone.trim(),
      bikeModel: bikeModel.trim(),
      service,
      note: note.trim(),
      createdAt: new Date().toLocaleString("en-IN"),
      status: "New",
    };
    setBookings((current) => [booking, ...current]);
    setSavedId(booking.id);
    setCustomerName("");
    setPhone("");
    setBikeModel("");
    setNote("");
  }

  function updateStatus(id: string, status: Status) {
    setBookings((current) => current.map((item) => item.id === id ? { ...item, status } : item));
  }

  function closeForm() {
    setFormOpen(false);
    setSavedId("");
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#080a0d] text-white">
      <div className="topline"><span className="topline-dot" /> MOTORCYCLE CARE · WORKSHOP OPERATIONS</div>
      <header className="site-header">
        <div className="header-inner">
          <a href="#home" className="brand" aria-label="Jai Mata Di Auto Garage home">
            <span className="brand-mark"><Wrench size={21} strokeWidth={2.2} /></span>
            <span><strong>JAI MATA DI</strong><small>AUTO GARAGE</small></span>
          </a>
          <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#process" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="#workspace" onClick={() => setMenuOpen(false)}>Garage OS</a>
            <button className="nav-cta" onClick={() => { setFormOpen(true); setMenuOpen(false); }}>Book a service <ArrowUpRight size={16} /></button>
          </nav>
          <button className="mobile-menu" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <section id="home" className="hero-shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> BUILT AROUND YOUR RIDE</div>
          <h1>Every ride<br />deserves <em>care.</em></h1>
          <p className="hero-description">Reliable motorcycle servicing, clear communication and a smarter workshop experience — all under one roof.</p>
          <div className="hero-actions">
            <button className="button-primary" onClick={() => setFormOpen(true)}>Request a service <ArrowRight size={18} /></button>
            <a className="button-quiet" href="#services">Explore services <span>↘</span></a>
          </div>
          <div className="hero-proof">
            <div className="proof-item"><strong>4+</strong><span>Workshop bays<br />planned capacity</span></div>
            <div className="proof-divider" />
            <div className="proof-item"><strong>20+</strong><span>Daily service<br />target</span></div>
            <div className="proof-divider" />
            <div className="proof-item"><strong>360°</strong><span>Bike care<br />approach</span></div>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract motorcycle workshop illustration">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-glow" />
          <div className="art-label label-top"><span className="live-dot" /> WORKSHOP EXPERIENCE</div>
          <div className="bike-illustration">
            <div className="bike-wheel wheel-back"><span /></div>
            <div className="bike-wheel wheel-front"><span /></div>
            <div className="bike-frame frame-main" />
            <div className="bike-frame frame-seat" />
            <div className="bike-frame frame-fork" />
            <div className="bike-frame frame-tank" />
            <div className="bike-frame frame-engine" />
            <div className="bike-frame frame-handle" />
            <div className="bike-frame frame-tail" />
            <div className="bike-light" />
          </div>
          <div className="art-label label-bottom"><span className="label-icon"><Wrench size={14} /></span> CARE THAT KEEPS YOU MOVING</div>
          <div className="art-index">JMD / 01</div>
        </div>
      </section>

      <section className="trust-strip">
        <div><span className="strip-icon"><ShieldCheck size={18} /></span><span><b>Safety-first checks</b><small>Careful inspection workflow</small></span></div>
        <div><span className="strip-icon"><ClipboardList size={18} /></span><span><b>Clear service requests</b><small>Know what your bike needs</small></span></div>
        <div><span className="strip-icon"><MessageCircle size={18} /></span><span><b>Customer-focused</b><small>Simple service communication</small></span></div>
      </section>

      <section id="services" className="section services-section">
        <div className="section-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> WHAT WE WORK ON</div><h2>Care for every<br /><em>kilometre.</em></h2></div>
          <p>From routine maintenance to specific mechanical concerns, start with a service request. The garage can confirm inspection details and pricing before work begins.</p>
        </div>
        <div className="service-grid">
          {services.map((item) => {
            const Icon = item.icon;
            return <article className="service-card" key={item.number}>
              <div className="service-card-top"><span>{item.number} / SERVICE</span><Icon size={21} /></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button onClick={() => { setService(item.title); setFormOpen(true); }}>Request this service <ArrowUpRight size={15} /></button>
            </article>;
          })}
        </div>
      </section>

      <section id="process" className="process-section">
        <div className="section process-inner">
          <div className="process-intro"><div className="eyebrow"><span className="eyebrow-line" /> SIMPLE FROM START TO FINISH</div><h2>Three steps.<br /><em>One smoother ride.</em></h2><p>A straightforward service journey, with clear updates at every stage.</p></div>
          <div className="process-steps">
            <div className="process-step"><span>01</span><div><h3>Send a request</h3><p>Share your bike model, contact number and the service you need.</p></div></div>
            <div className="process-step"><span>02</span><div><h3>Inspection & estimate</h3><p>The workshop reviews the issue and confirms the work and estimate with you.</p></div></div>
            <div className="process-step"><span>03</span><div><h3>Service progress</h3><p>Track the job reference and status in the garage workspace on this device.</p></div></div>
          </div>
        </div>
      </section>

      <section id="workspace" className="section workspace-section">
        <div className="workspace-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> JMD WORKSHOP SYSTEM</div><h2>One garage.<br /><em>Three workspaces.</em></h2></div>
          <p>A focused operations desk for the owner, mechanics and customers. This version stores demo requests in this browser only — it is not yet a shared multi-device system.</p>
        </div>
        <div className="workspace-panel">
          <div className="workspace-sidebar">
            <div className="sidebar-caption">SELECT WORKSPACE</div>
            {(["Owner", "Mechanic", "Customer"] as Role[]).map((item) => (
              <button key={item} className={role === item ? "role-button role-active" : "role-button"} onClick={() => setRole(item)}>
                <span className="role-icon">{item === "Owner" ? <ShieldCheck size={17} /> : item === "Mechanic" ? <Wrench size={17} /> : <Bike size={17} />}</span>
                <span>{item}<small>{item === "Owner" ? "Operations overview" : item === "Mechanic" ? "Workshop jobs" : "Service requests"}</small></span>
                <ArrowUpRight size={15} className="role-arrow" />
              </button>
            ))}
            <div className="sidebar-note"><span className="live-dot" /> LOCAL DEMO MODE</div>
          </div>
          <div className="workspace-main">
            <div className="workspace-main-head">
              <div><div className="workspace-kicker">JAI MATA DI / {role.toUpperCase()}</div><h3>{roleCopy[role].title}</h3><p>{roleCopy[role].subtitle}</p></div>
              {role === "Customer" ? <button className="small-action" onClick={() => setFormOpen(true)}>New request <ArrowUpRight size={15} /></button> : <span className="session-pill"><span className="live-dot" /> ON THIS DEVICE</span>}
            </div>

            {role === "Customer" ? (
              <div className="customer-desk">
                <div className="customer-desk-art"><Bike size={40} /><span>YOUR BIKE, OUR FOCUS</span></div>
                <div><h4>Need a service?</h4><p>Send the workshop your service details to create a local request reference.</p><button className="button-primary compact" onClick={() => setFormOpen(true)}>Create service request <ArrowRight size={16} /></button></div>
              </div>
            ) : (
              <>
                {role === "Owner" && <div className="metric-grid">
                  <div className="metric-box"><span>TOTAL REQUESTS</span><strong>{counts.total}</strong><small>Saved in this browser</small></div>
                  <div className="metric-box"><span>NEW</span><strong>{counts.new}</strong><small>Awaiting review</small></div>
                  <div className="metric-box"><span>IN PROGRESS</span><strong>{counts.active}</strong><small>Workshop queue</small></div>
                  <div className="metric-box"><span>COMPLETED</span><strong>{counts.completed}</strong><small>Marked complete</small></div>
                </div>}
                <div className="queue-head"><div><h4>{role === "Owner" ? "Service overview" : "Assigned work queue"}</h4><span>{visibleBookings.length} displayed</span></div><div className="filter-wrap"><select value={filter} onChange={(e) => setFilter(e.target.value as "All" | Status)} aria-label="Filter bookings"><option>All</option><option>New</option><option>In progress</option><option>Completed</option></select></div></div>
                {!ready ? <div className="empty-queue">Loading saved requests…</div> : visibleBookings.length === 0 ? (
                  <div className="empty-queue"><ClipboardList size={28} /><strong>No requests yet</strong><span>New service requests will appear here on this device.</span><button onClick={() => setFormOpen(true)}>Add a test request <ArrowRight size={15} /></button></div>
                ) : (
                  <div className="booking-list">{visibleBookings.map((item) => (
                    <article className="booking-row" key={item.id}>
                      <div className="booking-id">{item.id}<span className={"status status-" + item.status.toLowerCase().replace(" ", "-")}>{item.status}</span></div>
                      <div className="booking-details"><strong>{item.customerName} <span>·</span> {item.bikeModel}</strong><small>{item.service} · {item.phone}</small>{item.note && <small className="booking-note">{item.note}</small>}<small className="booking-date">{item.createdAt}</small></div>
                      <label className="status-select-label">JOB STATUS<select value={item.status} onChange={(e) => updateStatus(item.id, e.target.value as Status)}><option>New</option><option>In progress</option><option>Completed</option></select></label>
                    </article>
                  ))}</div>
                )}
              </>
            )}
            <div className="storage-warning"><span>i</span><p><b>Storage note:</b> Requests are saved in this browser's local storage. They are not sent to the garage, shared with other devices, or backed up to a server. Do not enter sensitive customer information in this demo.</p></div>
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div><div className="eyebrow"><span className="eyebrow-line" /> READY WHEN YOU ARE</div><h2>Let's get your bike<br /><em>back on the road.</em></h2></div>
        <button className="button-primary" onClick={() => setFormOpen(true)}>Start a service request <ArrowRight size={18} /></button>
      </section>

      <footer className="site-footer">
        <a href="#home" className="brand"><span className="brand-mark"><Wrench size={20} /></span><span><strong>JAI MATA DI</strong><small>AUTO GARAGE</small></span></a>
        <p>Motorcycle care · Workshop operations</p>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>

      {formOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) closeForm(); }}>
        <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <div className="modal-head"><div><div className="eyebrow"><span className="eyebrow-line" /> SERVICE ENQUIRY</div><h2 id="booking-title">{savedId ? "Request created." : "Tell us about your bike."}</h2></div><button className="modal-close" onClick={closeForm} aria-label="Close"><X /></button></div>
          {savedId ? <div className="success-state"><CheckCircle2 size={44} /><h3>Request reference created</h3><strong>{savedId}</strong><p>This request is saved only in this browser. It has not been sent to the garage.</p><button className="button-primary compact" onClick={closeForm}>Done <ArrowRight size={16} /></button></div> : <form className="booking-form" onSubmit={createBooking}>
            <label>Your name<input required maxLength={70} value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Enter your name" /></label>
            <label>Phone number<input required inputMode="tel" pattern="[0-9 +()-]{10,15}" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile number" /></label>
            <label>Bike model<input required maxLength={70} value={bikeModel} onChange={(e) => setBikeModel(e.target.value)} placeholder="e.g. Hero Splendor" /></label>
            <label>Service required<select value={service} onChange={(e) => setService(e.target.value)}>{services.map((item) => <option key={item.number}>{item.title}</option>)}<option>Other inspection</option></select></label>
            <label className="full-field">Issue / extra details<textarea maxLength={400} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Tell us briefly what needs attention (optional)" rows={3} /></label>
            <button className="button-primary submit-button" type="submit">Create local request <ArrowRight size={17} /></button>
            <p className="form-disclaimer">Demo only. No WhatsApp message, phone call or server submission will happen.</p>
          </form>}
        </div>
      </div>}
    </main>
  );
}
