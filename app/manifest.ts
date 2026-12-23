import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Parch GNU/Linux",
    short_name: "Parch Linux",
    description:
      "Arch-based GNU/Linux distribution with Btrfs snapshot rollbacks, ParchStore, and full Persian/RTL support.",
    start_url: "/en",
    display: "standalone",
    background_color: "#020917",
    theme_color: "#0f9f8f",
    icons: [
      {
        src: "/presskit/png/Parch_normal.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
