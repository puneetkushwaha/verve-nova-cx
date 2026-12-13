import React from "react";
import { PARENT_BRAND } from "@/lib/bpo-data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy & NDA Governance Policy | Verve Nova CX",
  description:
    "How Verve Nova CX & BPO protects client customer data, role-scoped CRM credentials, and confidentiality under mutual NDA.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="bg-[#fafafc] pt-36 pb-24 lg:pt-44">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h1 className="text-4xl font-normal tracking-[-0.03em] text-[#111114]">
          Privacy &amp; NDA Governance Policy
        </h1>
        <p className="mt-4 text-sm text-[#6d6f78]">
          {PARENT_BRAND.name} ({PARENT_BRAND.msmeId}) · {PARENT_BRAND.location}
        </p>

        <div className="mt-10 space-y-6 text-[15px] leading-relaxed text-[#4c4e57]">
          <p>
            Verve Nova CX collects contact details submitted via our pilot intake form solely
            to evaluate and onboard customer experience, technical support, and back-office
            BPO engagements.
          </p>
          <p>
            All active client operations run under strict mutual Non-Disclosure Agreements
            (NDAs) using role-scoped CRM/helpdesk credentials. Agents never extract or store
            client PII outside authorized client workspaces.
          </p>
          <p>
            For data access, correction, or deletion requests, email{" "}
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
