import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Verve Nova CX & BPO",
    short_name: "vervenova.cx",
    description:
      "Managed Customer Experience, D2C WhatsApp/Voice BPO, and Tier-1/Tier-2 Technical Support Pods by Verve Nova Technologies.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafafc",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/vnt-logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
