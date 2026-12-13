export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://cx.vervenovatech.com";

export const PARENT_BRAND = {
  name: "Verve Nova Technologies (VNT)",
  cxBrand: "vervenova.cx",
  displayBrand: "Verve Nova CX & BPO",
  parentUrl: "https://vervenovatech.com",
  email: "cx@vervenovatech.com",
  departmentEmails: [
    { role: "CX & BPO", email: "cx@vervenovatech.com" },
    { role: "Sales & Pods", email: "sales@vervenovatech.com" },
    { role: "Support", email: "support@vervenovatech.com" },
    { role: "Careers", email: "careers@vervenovatech.com" },
    { role: "Founder", email: "founder@vervenovatech.com" },
  ],
  phone: "+91 7380663685",
  phoneHref: "tel:+917380663685",
  location: "Noida, Delhi NCR, India",
  msmeId: "UDYAM-UP-10-0047070",
  founders: [
    {
      name: "Puneet Kushwaha",
      role: "Founder & CEO, Verve Nova Technologies",
      signaturePath:
        "M8 38 C22 14, 42 6, 36 28 C31 44, 52 16, 68 26 C78 32, 92 18, 108 24 C122 29, 134 20, 152 25",
    },
  ],
};

export interface CaseStudyItem {
  slug: string;
  client: string;
  headline: string;
  category: string;
  metricBadge: string;
  summary: string;
  outcomes: string[];
  channels: string[];
  accentBg: string;
  previewType: "d2c" | "saas" | "clinic" | "agency";
}

export const SELECTED_CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "d2c-cod-and-cx-desk",
    client: "D2C & E-Commerce Playbook",
    headline: "Reducing Cash-on-Delivery returns with proactive WhatsApp & voice confirmation",
    category: "D2C Retail",
    metricBadge: "Omnichannel CX",
    summary:
      "Bilingual D2C support workflows designed for Shopify and WooCommerce stores handling pre-dispatch COD calls, NDR courier follow-ups, and exchange tickets.",
    outcomes: [
      "Pre-dispatch order confirmation via WhatsApp & outbound calls",
      "Structured NDR courier coordination to minimize preventable RTO",
      "Unified Instagram DM, email, and live-chat response tracking",
    ],
    channels: ["WhatsApp Business", "Outbound Voice", "Instagram DMs", "Shopify"],
    accentBg: "from-[#f4efe9] via-[#ebe5dc] to-[#dfd7cb]",
    previewType: "d2c",
  },
  {
    slug: "saas-tier2-tech-desk",
    client: "B2B SaaS & Product Playbook",
    headline: "Resolving Tier-1 & Tier-2 technical tickets cleanly before developer escalation",
    category: "SaaS & Tech",
    metricBadge: "Tech Support L1/L2",
    summary:
      "Technical support specialists trained alongside engineers to inspect browser DevTools, review webhook payloads, assist onboarding, and file reproducible bug tickets.",
    outcomes: [
      "First-line technical triage across Intercom, Zendesk, and Freshdesk",
      "Structured webhook, API log, and user-permission troubleshooting",
      "Clean Jira or Linear bug reproduction reports for core engineers",
    ],
    channels: ["Intercom", "Zendesk", "Jira / Linear", "Webhook Logs"],
    accentBg: "from-[#e9eef8] via-[#dce5f7] to-[#cdd9f2]",
    previewType: "saas",
  },
  {
    slug: "clinic-patient-booking-pod",
    client: "Healthcare & Clinic Operations",
    headline: "Consistent appointment coordination across inbound calls, WhatsApp & follow-ups",
    category: "Healthcare Ops",
    metricBadge: "Patient Care Desk",
    summary:
      "Courteous front-desk support workflows built for clinics and wellness centers managing consultation bookings, reschedules, and CRM call notes.",
    outcomes: [
      "Organized inbound call answering and missed-call callback logs",
      "WhatsApp appointment reminders and slot confirmations",
      "Clean daily lead disposition synced inside your clinic CRM",
    ],
    channels: ["Inbound Voice", "WhatsApp Care", "Calendar Ops", "CRM"],
    accentBg: "from-[#eaf3ef] via-[#dcece4] to-[#cfe4d9]",
    previewType: "clinic",
  },
  {
    slug: "white-label-agency-overflow",
    client: "Agency & Growth Partner Pod",
    headline: "NDA-protected support & CRM operations scaling alongside your client roster",
    category: "White-Label BPO",
    metricBadge: "Dedicated Pods",
    summary:
      "Flexible 1 to 5+ seat teams operating directly inside partner Slack, HubSpot, and helpdesks during campaign launches and extended shift windows.",
    outcomes: [
      "Mutual NDA and role-scoped access inside existing partner tools",
      "Flexible 1-seat to multi-seat scaling matched to project demand",
      "Shift windows aligned with India, Middle East, UK & US overlap hours",
    ],
    channels: ["Partner Slack", "HubSpot", "Cloud Telephony", "Email"],
    accentBg: "from-[#f3edf7] via-[#e7ddf2] to-[#dcd0eb]",
    previewType: "agency",
  },
];

export interface CapabilityItem {
  num: string;
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
  slaStat: string;
  shiftStat: string;
  previewSubtitle: string;
  previewRows: { label: string; value: string; status: string }[];
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    num: "01",
    id: "omnichannel-cx",
    title: "Omnichannel D2C & Voice CX",
    shortTitle: "Omnichannel D2C CX",
    description:
      "We manage brand-aligned customer experience desks across WhatsApp Business, inbound/outbound voice, email, and social DMs with clear response targets.",
    deliverables: [
      "Inbound & Outbound Voice (English & Hindi)",
      "WhatsApp Business & Instagram DM Support",
      "COD Order Verification & NDR Follow-Ups",
      "Shopify / WooCommerce Returns & Exchanges",
      "Clinic & Service Appointment Scheduling",
      "Daily FRT, Resolution & Disposition Logs",
    ],
    slaStat: "SoW-Defined FRT",
    shiftStat: "Bilingual Voice & Chat",
    previewSubtitle: "Sample Workflow · D2C & Service Desk",
    previewRows: [
      { label: "COD Confirmation Call Workflow", value: "Outbound Voice · SOP", status: "Tracked" },
      { label: "NDR Courier Address Follow-Up", value: "WhatsApp Business", status: "Handled" },
      { label: "Order Exchange & Return Request", value: "Shopify + Social DM", status: "Logged" },
      { label: "Clinic Consultation Scheduling", value: "Inbound Voice", status: "Booked" },
    ],
  },
  {
    num: "02",
    id: "tech-support",
    title: "Tier-1 & Tier-2 Technical Support",
    shortTitle: "Tech Support L1 / L2",
    description:
      "Supported by Verve Nova’s engineering studio, our technical agents assist with DevTools inspection, webhook checks, user onboarding, and clean escalations.",
    deliverables: [
      "Zendesk, Intercom, Freshdesk & Crisp Operations",
      "API Payload & Webhook Log Verification",
      "SaaS User Onboarding & Walkthrough Calls",
      "Browser DevTools & Console Error Triage",
      "Clean Reproducible Jira / Linear Escalations",
      "Help Center & SOP Documentation Updates",
    ],
    slaStat: "L1 & L2 Triage",
    shiftStat: "Studio-Backed",
    previewSubtitle: "Sample Workflow · SaaS Helpdesk Queue",
    previewRows: [
      { label: "Webhook Payload Mismatch Check", value: "DevTools + Logs", status: "Triaged" },
      { label: "User Onboarding & Access Setup", value: "Intercom Thread", status: "Assisted" },
      { label: "CSV Import Format Validation", value: "Helpdesk Ticket", status: "Resolved" },
      { label: "Reproducible Bug Escalation", value: "Jira / Linear", status: "Documented" },
    ],
  },
  {
    num: "03",
    id: "back-office-ops",
    title: "Virtual Ops & Back-Office Pods",
    shortTitle: "Back-Office & CRM Ops",
    description:
      "Structured operations specialists who keep your CRM, spreadsheets, marketplace catalogs, billing reconciliations, and lead qualification pipelines clean daily.",
    deliverables: [
      "CRM Hygiene, Lead Tagging & Enrichment",
      "Inbound Lead Qualification & Demo Scheduling",
      "Marketplace Catalog & Inventory Audits",
      "Invoice Reconciliation & Order Auditing",
      "Audio/Text Transcription & QA Verification",
      "Structured Weekly Ops Reporting",
    ],
    slaStat: "QA Spot Audits",
    shiftStat: "Dedicated SOPs",
    previewSubtitle: "Sample Workflow · Back-Office Pipeline",
    previewRows: [
      { label: "Inbound CRM Lead Qualification", value: "HubSpot / Zoho", status: "Tagged" },
      { label: "Marketplace SKU Metadata Audit", value: "Catalog SOP", status: "Reviewed" },
      { label: "Order & Payout Sheet Reconciliation", value: "Daily Ledger", status: "Matched" },
      { label: "Call & Ticket Quality Sampling", value: "Internal QA", status: "Verified" },
    ],
  },
  {
    num: "04",
    id: "white-label-bpo",
    title: "White-Label & Overflow Pods",
    shortTitle: "White-Label Pods",
    description:
      "Plug NDA-protected 1 to 5+ seat capacity into your agency or business stack for product launches, seasonal peaks, or extended timezone coverage as agreed.",
    deliverables: [
      "Mutual NDA & Access Governance Controls",
      "Operate Inside Your Slack, HubSpot & Dialers",
      "Start Small with 1 to 5+ Dedicated Seats",
      "Scoped Pilot Trials Before Monthly Retainers",
      "Shift Alignment for IST, UAE, UK & US Windows",
      "Planned Backup Coverage per Agreed SoW",
    ],
    slaStat: "1–5+ Scoped Seats",
    shiftStat: "SoW Shift Windows",
    previewSubtitle: "Sample Coverage · Regional Shift Alignment",
    previewRows: [
      { label: "India Core Window (IST)", value: "Standard Day / Extended", status: "Available" },
      { label: "Middle East Overlap (UAE GST)", value: "As Scoped in SoW", status: "Available" },
      { label: "UK / Europe Overlap (GMT)", value: "As Scoped in SoW", status: "Available" },
      { label: "US East Overlap (EST)", value: "As Scoped in SoW", status: "On Request" },
    ],
  },
];

export const PRICING_DATA = {
  monthly: {
    nanodose: {
      tabLabel: "Starter Pod (1 Seat)",
      badge: "SINGLE SEAT POD",
      subtitle:
        "One dedicated brand-trained CX specialist working as an extension of your team.",
      priceHint: "Custom monthly quote scoped by shift & channel",
      commitment: "Scoped 1-week paid pilot option · Clear notice terms",
      features: [
        "1 dedicated agent aligned to agreed shift hours",
        "WhatsApp Business, Email, Live Chat or Voice",
        "Structured SOP, tone & product onboarding",
        "Regular FRT, resolution & handover logs",
        "Mutual NDA & role-scoped tool credentials",
      ],
    },
    microdose: {
      tabLabel: "Growth Pod (2–5 Seats)",
      badge: "MOST POPULAR",
      subtitle:
        "A coordinated multi-seat pod shaped around growing order volumes, COD calling, or SaaS tickets.",
      priceHint: "Custom multi-seat quote",
      commitment: "Extended shift coverage + QA oversight as scoped",
      features: [
        "2 to 5 dedicated CX or Technical L1/L2 agents",
        "Coordinated Voice, WhatsApp & Helpdesk coverage",
        "Proactive COD confirmation & NDR follow-ups",
        "Weekly QA call audits & SOP refinement",
        "Planned backup coordination per agreed SoW",
      ],
    },
  },
  custom: {
    title: "Enterprise & White-Label Desk",
    subtitle:
      "Multi-seat or timezone-aligned operations tailored around your CRM, cloud telephony, internal workflows, and target SLAs defined in a formal Statement of Work.",
    priceHint: "Custom Retainer or Per-Seat Agreement",
    commitment: "Dedicated Lead · Multi-shift · Custom Integrations",
    features: [
      "Custom seat counts across agreed regional shifts",
      "White-label operation directly in your Slack, Jira & CRM",
      "Team lead oversight & structured escalation runbooks",
      "Optional CRM/webhook setup with Verve Nova Engineering",
      "Mutual NDA & clean credential governance",
    ],
  },
};

export const SHIFT_REGIONS = [
  { region: "India Core (IST)", window: "Day & Extended Shifts", languages: "English · Hindi", focus: "D2C Voice, WhatsApp, NDR, Clinics" },
  { region: "Middle East (UAE GST)", window: "Scheduled SoW Window", languages: "English · Hindi", focus: "E-Commerce CX, Services, Bookings" },
  { region: "United Kingdom (GMT/BST)", window: "Afternoon–Evening IST Overlap", languages: "English", focus: "SaaS L1/L2 Support, Agency Pods" },
  { region: "North America (US EST)", window: "Scoped Overlap Hours", languages: "English", focus: "Queue Triage & Back-Office CRM Ops" },
];

export const TOOL_STACK = [
  "Zendesk",
  "Freshdesk",
  "Intercom",
  "WhatsApp Business",
  "Shopify",
  "HubSpot",
  "Zoho CRM",
  "Crisp Chat",
  "Jira & Linear",
  "Exotel / Cloud Telephony",
  "Slack",
  "Verve CRM",
];

export const BPO_FAQS = [
  {
    q: "How long does it take to onboard a dedicated Verve Nova CX pod?",
    a: "Most standard 1 to 5 seat pods onboard within a few business days once your SOPs, brand tone notes, and tool credentials (Zendesk, Shopify, WhatsApp, or CRM) are shared. Complex multi-shift enterprise desks follow an agreed SoW launch schedule.",
  },
  {
    q: "Can we start with 1 seat before scaling to a larger pod?",
    a: "Yes. You can begin with a single dedicated seat or a scoped 1-week paid pilot engagement so you can evaluate call quality, response speed, and SOP adherence before adding more seats.",
  },
  {
    q: "What languages and timezones do you cover?",
    a: "Our Noida, Delhi NCR operations team supports fluent English and Hindi desks, with shift schedules planned around India (IST) as well as overlap windows for UAE, UK, and US East hours based on your agreement.",
  },
  {
    q: "How does your Tier-1 & Tier-2 tech support team work?",
    a: "Because Verve Nova CX is part of Verve Nova Technologies, our technical support staff are trained to check console logs, webhook responses, and onboarding flows and escalate clean, reproducible tickets via Jira or Linear—helping reduce unnecessary interruptions for your core developers.",
  },
  {
    q: "Do you handle D2C Cash-on-Delivery (COD) confirmation and NDR calls?",
    a: "Yes. For D2C brands using Shopify or WooCommerce, our team handles WhatsApp and outbound voice order verification along with courier NDR follow-up calls to help reduce avoidable return-to-origin shipments.",
  },
  {
    q: "How is client data and confidentiality protected?",
    a: "Every client engagement starts with a mutual Non-Disclosure Agreement (NDA), role-scoped credential access inside your existing CRM/helpdesk, and operational governance under Verve Nova Technologies (MSME Udyam: UDYAM-UP-10-0047070).",
  },
];
