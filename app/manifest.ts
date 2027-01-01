import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Alan 手撕财报 · Alan Research",
    short_name: "Alan 手撕财报",
    description: "手撕百页财报，用结构图表讲明白。",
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
