import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aryan Arora | Software Engineer",
    short_name: "Aryan Arora",
    description:
      "Portfolio of Aryan Arora, Software Engineer specializing in Flutter mobile applications, Python FastAPI backends, React/Next.js web apps, and AI integrations.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0C0F",
    theme_color: "#0B0C0F",
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
