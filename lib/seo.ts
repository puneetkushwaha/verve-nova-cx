import type { Metadata } from "next";
import { PARENT_BRAND, SITE_URL } from "./bpo-data";

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const canonical = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const defaultKeywords = [
    "Verve Nova CX",
    "Verve Nova BPO",
    "Customer Support Outsourcing Noida",
    "D2C Customer Support Agency India",
    "WhatsApp and Voice BPO India",
    "COD Verification RTO Reduction BPO",
    "Tier 1 Tier 2 Technical Support Outsourcing",
    "White Label BPO Pods for Agencies",
    "Dedicated Customer Care Pod 1 Seat",
    "Verve Nova Technologies BPO",
  ];

  return {
    title,
    description,
    keywords: Array.from(new Set([...defaultKeywords, ...keywords])),
    icons: {
      icon: "/vnt-logo.png",
      shortcut: "/vnt-logo.png",
      apple: "/vnt-logo.png",
    },
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: `${PARENT_BRAND.cxBrand} — Verve Nova CX & BPO`,
      title,
      description,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}
