import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Friendly Faces — Every face deserves a reason to smile.",
    short_name: "Friendly Faces",
    description:
      "A youth-led social organization from Vartak Nagar, Thane West, turning everyday kindness into consistent community action since 2021.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f8faf5",
    theme_color: "#5ed72d",
    lang: "en-IN",
    categories: ["community", "education", "social"],
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/logo/friendly-faces-mark.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
