import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Abha Haraj Market | سوق أبها حراج",
    short_name: "Abha Haraj",
    description:
      "Furniture and appliance sourcing in Khamis Mushait & Abha — wardrobes, showcases, cabinets, ACs, fridges, kitchen & aluminum.",
    start_url: "/ar",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f4d40",
    lang: "ar",
    dir: "rtl",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-32.png",
        sizes: "32x32",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo-header.png",
        sizes: "900x243",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
