"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const durations = ["4 nights", "5 nights", "6 nights", "7 nights", "8 nights", "9 nights", "10 nights", "10 nights +"];

type Status = "idle" | "sending" | "sent" | "error";

export default function EnquiryForm({ tone = "light" }: { tone?: "light" | "cream" | "dark" }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.website) return; // honeypot
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { delivered?: boolean };
      if (!res.ok) throw new Error();
      if (!json.delivered) {
        // No mail provider configured yet: hand the enquiry to the visitor's mail app
        const body = Object.entries(data)
          .filter(([k, v]) => v && k !== "website")
          .map(([k, v]) => `${k}: ${v}`)
          .join("\n");
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Retreat enquiry")}&body=${encodeURIComponent(body)}`;
      }
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const dark = tone === "dark";
  const label = `mb-1.5 block font-display text-[13px] font-semibold ${dark ? "text-white/80" : "text-ink"}`;
  const bg =
    tone === "cream"
      ? "[&_.field]:bg-white"
      : dark
        ? "[color-scheme:dark] [&_.field]:border-white/15 [&_.field]:bg-white/[0.04] [&_.field]:text-white [&_.field:focus]:border-blush [&_.field:focus]:shadow-none [&_option]:bg-night"
        : "[&_.field]:bg-cream/40";

  if (status === "sent") {
    return (
      <div className={`grid min-h-64 place-items-center p-8 text-center ${dark ? "border border-white/15 text-white/75" : "bg-cream"}`}>
        <div>
          <p className={`font-display text-2xl font-bold ${dark ? "text-white" : "text-ink"}`}>Thank you!</p>
          <p className="mt-2">We will get back to you within 24 hours.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`grid gap-4 sm:grid-cols-2 xl:grid-cols-3 ${bg}`}>
      <div>
        <label className={label} htmlFor="firstName">First name *</label>
        <input id="firstName" name="firstName" required className="field" autoComplete="given-name" />
      </div>
      <div>
        <label className={label} htmlFor="lastName">Last name *</label>
        <input id="lastName" name="lastName" required className="field" autoComplete="family-name" />
      </div>
      <div>
        <label className={label} htmlFor="email">Email *</label>
        <input id="email" name="email" type="email" required className="field" autoComplete="email" />
      </div>
      <div className="sm:col-span-2 xl:col-span-1">
        <label className={label} htmlFor="leader">Retreat leader&apos;s name</label>
        <input id="leader" name="leader" className="field" />
      </div>
      <div>
        <label className={label} htmlFor="startDate">Desired start date</label>
        <input id="startDate" name="startDate" type="date" className="field" />
      </div>
      <div>
        <label className={label} htmlFor="duration">Duration *</label>
        <select id="duration" name="duration" required className="field">
          {durations.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </div>
      <div>
        <label className={label} htmlFor="groupSize">Group size *</label>
        <select id="groupSize" name="groupSize" required className="field">
          <option>6–12</option>
          <option>12–24</option>
        </select>
      </div>
      <div>
        <div>
          <label className={label} htmlFor="retreatType">Type of retreat</label>
          <select id="retreatType" name="retreatType" className="field">
            <option>Yoga / Fitness</option>
            <option>Yoga / Surf</option>
          </select>
        </div>
      </div>
      <div>
        <div>
          <label className={label} htmlFor="stayType">Type of stay</label>
          <select id="stayType" name="stayType" className="field">
            <option>Corporate event</option>
            <option>Family stay</option>
          </select>
        </div>
      </div>
      <div className="sm:col-span-2 xl:col-span-3">
        <label className={label} htmlFor="message">Your question</label>
        <textarea id="message" name="message" rows={3} className="field resize-y" />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2 xl:col-span-3">
        <button type="submit" disabled={status === "sending"} className={`btn disabled:opacity-60 ${dark ? "" : "btn-dark"}`}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        {status === "error" && (
          <p className={`text-sm ${dark ? "text-red-300" : "text-red-700"}`}>
            Something went wrong. Email us at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        )}
      </div>
    </form>
  );
}
