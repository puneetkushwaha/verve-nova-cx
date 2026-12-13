import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { SmoothScroll } from "@/components/smooth-scroll";
import { RulerProgress } from "@/components/ruler-progress";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BPO_FAQS, PARENT_BRAND, SITE_URL } from "@/lib/bpo-data";
import { buildMetadata } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Verve Nova CX & BPO | Managed Customer Support, Voice, WhatsApp & Tech Pods",
    description:
      "Dedicated customer experience, D2C WhatsApp/Voice BPO, COD verification, and Tier-1/Tier-2 tech support pods under Verve Nova Technologies (Noida, MSME Verified).",
    path: "/",
  }),
  verification: {
    google: "GfKcs2U6i040Xdk3gc6yBf27eDH2FyIyiqlP4GxQgYE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: PARENT_BRAND.displayBrand,
    alternateName: PARENT_BRAND.cxBrand,
    url: SITE_URL,
    logo: `${SITE_URL}/vnt-logo.png`,
    email: PARENT_BRAND.email,
    telephone: PARENT_BRAND.phone,
    parentOrganization: {
      "@type": "Organization",
      name: PARENT_BRAND.name,
      url: PARENT_BRAND.parentUrl,
      identifier: PARENT_BRAND.msmeId,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    areaServed: ["India", "Noida", "Delhi NCR", "United Arab Emirates", "United Kingdom", "United States"],
    serviceType: [
      "Customer Support Outsourcing (BPO)",
      "Omnichannel WhatsApp & Voice Support",
      "D2C COD Confirmation & RTO Reduction",
      "Tier-1 & Tier-2 Technical Support",
      "White-Label Agency Support Pods",
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BPO_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased selection:bg-[#2563eb] selection:text-white">
        <Script
          id="cx-org-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Script
          id="cx-faq-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <SmoothScroll>
          <Navbar />
          <RulerProgress />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
