import type { NextConfig } from "next";

// BASE_PATH = sub-calea de pe GitHub Pages (ex. "/salon-demo"). Gol pentru dezvoltare locală.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  ...(basePath ? { basePath } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    // THEME=barber suprascrie tema din content/site.ts
    NEXT_PUBLIC_THEME: process.env.THEME ?? "",
    NEXT_PUBLIC_SITE_URL: process.env.SITE_URL ?? "",
    // Link către cealaltă variantă de temă (doar pe demo-ul publicat)
    NEXT_PUBLIC_ALT_THEME_URL: process.env.ALT_THEME_URL ?? "",
  },
};

export default nextConfig;
