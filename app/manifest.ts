import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alan 手撕财报 · PeelLedger",
    short_name: "Alan 手撕财报",
    description: "把百页财报与行业研报，拆成一本能读完的图解书。",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f1ea",
    theme_color: "#1e4d3a",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
