import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/bpo-data";

export default function robots(): MetadataRoute.Robots {
  const bots = [
    "*",
    "Googlebot",
    "Bingbot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "PerplexityBot",
    "Google-Extended",
    "Applebot",
  ];

  return {
    rules: bots.map((userAgent) => ({
      userAgent,
      allow: "/",
      disallow: ["/api/"],
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
