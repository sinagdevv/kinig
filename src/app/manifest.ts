import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kinig",
    short_name: "Kinig",
    description: "Accessible bedside communication for patients who cannot speak.",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    background_color: "#F3F2EA",
    theme_color: "#244B40",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
