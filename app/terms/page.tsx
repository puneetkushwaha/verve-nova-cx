import React from "react";
import { PARENT_BRAND } from "@/lib/bpo-data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Service Terms & SLA Principles | Verve Nova CX",
  description:
    "Standard operating terms, 1-week pilot conditions, and SLA billing transparency for Verve Nova CX & BPO engagements.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="bg-[#fafafc] pt-36 pb-24 lg:pt-44">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h1 className="text-4xl font-normal tracking-[-0.03em] text-[#111114]">
          Service Terms &amp; SLA Principles
        </h1>
        <p className="mt-4 text-sm text-[#6d6f78]">
          {PARENT_BRAND.name} ({PARENT_BRAND.msmeId}) · {PARENT_BRAND.location}
        </p>

        <div className="mt-10 space-y-6 text-[15px] leading-relaxed text-[#4c4e57]">
          <p>
            Every Verve Nova CX pod engagement is governed by a mutually signed Statement of
            Work (SoW) defining active shift hours, supported channels, target First Response
            Time (FRT), and escalation rules.
          </p>
          <p>
            1-Week Pilot Pods allow prospective clients to test operational fit prior to
            committing to monthly retainers. Monthly pods operate without long-term lock-ins
            beyond the agreed notice window.
          </p>
          <p>
            Questions regarding terms or enterprise MSAs can be directed to{" "}
            <a
              href={`mailto:${PARENT_BRAND.email}`}
              className="font-medium text-[#2563eb] underline"
            >
              {PARENT_BRAND.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
