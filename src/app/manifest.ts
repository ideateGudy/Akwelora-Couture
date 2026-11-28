import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Akwelora Couture",
    short_name: "Akwelora",
    description:
      "African Heritage. Global Elegance. Bespoke luxury fashion house in Lagos, Nigeria.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF6EE",
    theme_color: "#0B0A09",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
