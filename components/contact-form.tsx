"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Mail, Phone, ShieldCheck } from "lucide-react";
import { PARENT_BRAND } from "@/lib/bpo-data";

export function ContactForm() {
  const searchParams = useSearchParams();
  const defaultPlan = searchParams.get("plan") || "microdose";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [podType, setPodType] = useState(
    defaultPlan === "enterprise"
      ? "Enterprise / White-Label Desk (5+ Seats)"
      : defaultPlan === "nanodose"
        ? "Starter Pod (1 Dedicated Seat)"
        : "Growth CX Pod (2–5 Seats)"
  );
  const [shift, setShift] = useState("India & APAC (IST)");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          podType,
          shift,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send request.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email us directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-[26px] border border-emerald-500/20 bg-white p-8 shadow-lg sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-5 text-2xl font-medium text-[#111114]">
          Pilot brief received.
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-[#5c5e68]">
          Thanks, <span className="font-medium text-[#111114]">{name}</span>. Our CX
          operations lead will review your queue brief and follow up via{" "}
          <span className="font-medium text-[#111114]">{email}</span> or phone to schedule
          an SOP walkthrough and scope discussion.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-xs text-[#6d6f78]">
          <span className="rounded-full bg-[#f1f2f6] px-3.5 py-1.5">Pod: {podType}</span>
          <span className="rounded-full bg-[#f1f2f6] px-3.5 py-1.5">Shift: {shift}</span>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[26px] border border-black/[0.08] bg-white p-7 shadow-[0_24px_60px_rgba(17,17,20,0.06)] sm:p-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-[#4c4e57]">
            Full name *
          </label>
          <input
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav Mehta"
            className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#fafafc] px-4 py-3 text-sm text-[#111114] outline-none transition focus:border-[#2563eb] focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#4c4e57]">
            Work email *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#fafafc] px-4 py-3 text-sm text-[#111114] outline-none transition focus:border-[#2563eb] focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#4c4e57]">
            Phone / WhatsApp *
          </label>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98..."
            className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#fafafc] px-4 py-3 text-sm text-[#111114] outline-none transition focus:border-[#2563eb] focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#4c4e57]">
            Brand / Company name
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your company or store URL"
            className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#fafafc] px-4 py-3 text-sm text-[#111114] outline-none transition focus:border-[#2563eb] focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#4c4e57]">
            Engagement Tier
          </label>
          <select
            value={podType}
            onChange={(e) => setPodType(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#fafafc] px-4 py-3 text-sm text-[#111114] outline-none transition focus:border-[#2563eb] focus:bg-white"
          >
            <option>Starter Pod (1 Dedicated Seat)</option>
            <option>Growth CX Pod (2–5 Seats)</option>
            <option>Enterprise / White-Label Desk (5+ Seats)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#4c4e57]">
            Target Timezone / Shift
          </label>
          <select
            value={shift}
            onChange={(e) => setShift(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#fafafc] px-4 py-3 text-sm text-[#111114] outline-none transition focus:border-[#2563eb] focus:bg-white"
          >
            <option>India &amp; APAC (IST)</option>
            <option>Middle East (UAE GST)</option>
            <option>UK / Europe (GMT / CET)</option>
            <option>US East Overlap (EST)</option>
            <option>Multi-Shift / Extended Coverage (Custom SoW)</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label className="block text-xs font-medium text-[#4c4e57]">
          Channels, daily volume &amp; tools (WhatsApp, Voice, Shopify, Zendesk, CRM) *
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your daily ticket/call volume, channels needed (WhatsApp, Voice, Email, Tier-1 Tech), and when you'd like to start..."
          className="mt-1.5 w-full rounded-xl border border-black/10 bg-[#fafafc] px-4 py-3 text-sm text-[#111114] outline-none transition focus:border-[#2563eb] focus:bg-white"
        />
      </div>

      {error && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-600">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="btn-cobalt inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-medium text-white disabled:opacity-60"
        >
          {submitting ? "Sending brief..." : "Submit BPO brief"}
        </button>

        <div className="flex items-center gap-2 text-xs text-[#6d6f78]">
          <ShieldCheck className="h-4 w-4 text-[#2563eb]" />
          <span>Prompt reply · Mutual NDA available</span>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap gap-5 border-t border-black/[0.06] pt-5 text-xs text-[#6d6f78]">
        <a
          href={`mailto:${PARENT_BRAND.email}`}
          className="inline-flex items-center gap-1.5 hover:text-[#111114]"
        >
          <Mail className="h-3.5 w-3.5" />
          {PARENT_BRAND.email}
        </a>
        <a
          href={PARENT_BRAND.phoneHref}
          className="inline-flex items-center gap-1.5 hover:text-[#111114]"
        >
          <Phone className="h-3.5 w-3.5" />
          {PARENT_BRAND.phone}
        </a>
      </div>
    </form>
  );
}
