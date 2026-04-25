"use client";

import { useState } from "react";
import { Calendar, Users, Clock, Mail, User, ArrowRight, CheckCircle2 } from "lucide-react";

export default function ReservationForm({ venue }) {
  const todayIso = new Date("2026-04-25").toISOString().slice(0, 10);
  const [form, setForm] = useState({
    date: venue.matches[0]?.date || todayIso,
    time: venue.matches[0]?.time || "20:45",
    groupSize: 2,
    name: "",
    email: "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | done | error
  const [confirmed, setConfirmed] = useState(null);

  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const total = form.groupSize * venue.price_per_person;

  async function submit(e) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ venueId: venue.id, ...form, groupSize: Number(form.groupSize) }),
      });
      if (!res.ok) throw new Error("Server rejected");
      const data = await res.json();
      setConfirmed(data.reservation);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done" && confirmed) {
    return <Confirmation reservation={confirmed} />;
  }

  return (
    <form
      onSubmit={submit}
      className="bg-ink-700 border border-cream-100/10 p-5 sm:p-6 lg:p-8 lg:sticky lg:top-24 relative overflow-hidden"
    >
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-amber-400/5 blur-3xl pointer-events-none" />

      <div className="relative">
        <div className="flex items-baseline justify-between mb-1">
          <div className="eyebrow">Reserve</div>
          <div className="scoreboard text-xs text-amber-300">{venue.spots_left} spots left</div>
        </div>
        <div className="font-display text-2xl sm:text-3xl tracking-tightest text-cream-100 mb-1">
          €{venue.price_per_person}<span className="text-sm sm:text-base text-cream-100/50 font-sans"> per person</span>
        </div>
        <div className="text-sm text-cream-100/60">{venue.headline_match}</div>

        <div className="editorial-rule my-6" />

        <div className="grid grid-cols-2 gap-3">
          <FieldLabel icon={Calendar} label="Date">
            <select
              value={form.date}
              onChange={(e) => {
                const m = venue.matches.find((mm) => mm.date === e.target.value);
                update("date", e.target.value);
                if (m) update("time", m.time);
              }}
              className="bg-ink-800 border border-cream-100/10 px-3 py-2.5 text-sm text-cream-100 w-full outline-none focus:border-amber-400 transition-colors"
            >
              {venue.matches.map((m) => (
                <option key={m.date} value={m.date}>
                  {fmtDate(m.date)} — {m.home}
                </option>
              ))}
            </select>
          </FieldLabel>
          <FieldLabel icon={Clock} label="Kickoff">
            <input
              value={form.time}
              onChange={(e) => update("time", e.target.value)}
              type="time"
              className="bg-ink-800 border border-cream-100/10 px-3 py-2.5 text-sm text-cream-100 w-full outline-none focus:border-amber-400 transition-colors scoreboard"
              style={{ colorScheme: "dark" }}
            />
          </FieldLabel>
          <FieldLabel icon={Users} label="Group">
            <input
              type="number"
              min={1}
              max={venue.spots_left}
              value={form.groupSize}
              onChange={(e) => update("groupSize", e.target.value)}
              className="bg-ink-800 border border-cream-100/10 px-3 py-2.5 text-sm text-cream-100 w-full outline-none focus:border-amber-400 transition-colors scoreboard"
            />
          </FieldLabel>
          <FieldLabel icon={null} label="Total">
            <div className="bg-ink-800 border border-cream-100/10 px-3 py-2.5 text-sm font-display text-amber-400 tracking-tightest text-2xl leading-none">
              €{total}
            </div>
          </FieldLabel>
          <FieldLabel icon={User} label="Name" full>
            <input
              required
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Lukas Huber"
              className="bg-ink-800 border border-cream-100/10 px-3 py-2.5 text-sm text-cream-100 w-full outline-none focus:border-amber-400 transition-colors placeholder-cream-100/30"
            />
          </FieldLabel>
          <FieldLabel icon={Mail} label="Email" full>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="lukas@example.at"
              className="bg-ink-800 border border-cream-100/10 px-3 py-2.5 text-sm text-cream-100 w-full outline-none focus:border-amber-400 transition-colors placeholder-cream-100/30"
            />
          </FieldLabel>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-6 w-full btn-primary justify-center"
        >
          {status === "submitting" ? "Reserving…" : <>Pay & confirm · €{total} <ArrowRight className="w-4 h-4" /></>}
        </button>

        <p className="mt-4 text-[11px] text-cream-100/40 text-center font-mono uppercase tracking-[0.2em]">
          MVP · No charge applied · Demo flow
        </p>

        {status === "error" && (
          <div className="mt-4 text-sm text-ruby-500 text-center">Something went wrong. Try again.</div>
        )}
      </div>
    </form>
  );
}

function FieldLabel({ icon: Icon, label, children, full }) {
  return (
    <label className={full ? "col-span-2" : ""}>
      <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-cream-100/50 mb-1.5 flex items-center gap-1.5">
        {Icon && <Icon className="w-3 h-3 text-amber-300" />}
        {label}
      </div>
      {children}
    </label>
  );
}

function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", weekday: "short" });
}

function Confirmation({ reservation }) {
  return (
    <div className="bg-cream-100 text-ink-900 p-6 sm:p-8 ticket relative overflow-hidden lg:sticky lg:top-24">
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-amber-400/40 blur-3xl pointer-events-none" />
      <div className="relative">
        <div className="flex items-center gap-2 text-moss-500 mb-5 sm:mb-6">
          <CheckCircle2 className="w-5 h-5" />
          <div className="text-[10px] font-mono uppercase tracking-[0.3em]">Confirmed · {reservation.id}</div>
        </div>

        <div className="font-display text-3xl sm:text-4xl tracking-tightest leading-[0.95]">
          You're in for <em className="not-italic italic">{fmtDate(reservation.date)}</em>.
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-y-3 sm:gap-y-4 scoreboard">
          <Cell k="Match" v={reservation.match} />
          <Cell k="Kickoff" v={reservation.time} />
          <Cell k="Venue" v={reservation.venueName} />
          <Cell k="Block" v={"A·" + Math.floor(Math.random() * 99 + 1).toString().padStart(2, "0")} />
          <Cell k="Guests" v={String(reservation.groupSize)} />
          <Cell k="Total" v={`€${reservation.total}`} />
        </div>

        <div className="bg-[repeating-linear-gradient(to_right,#0A1628_0,#0A1628_3px,transparent_3px,transparent_6px)] h-px my-5 sm:my-6" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-ink-700/70">
            We've emailed your reservation to{" "}
            <span className="font-medium text-ink-900">{reservation.email}</span>.
          </div>
          <a href={`/venues/${reservation.venueId}`} className="text-amber-500 text-xs font-medium uppercase tracking-wider hover:text-amber-600 whitespace-nowrap">
            Reserve again →
          </a>
        </div>
      </div>
    </div>
  );
}

function Cell({ k, v }) {
  return (
    <div>
      <div className="text-[9px] font-mono uppercase tracking-[0.3em] text-ink-700/50">{k}</div>
      <div className="text-base font-medium text-ink-900 mt-0.5">{v}</div>
    </div>
  );
}
