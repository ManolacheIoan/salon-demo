import type { NextConfig } from "next";
import { tema, teme, type NumeTema } from "./content/site";

// BASE_PATH = sub-calea de pe GitHub Pages (ex. "/salon-demo"). Gol pentru dezvoltare locală.
const basePath = process.env.BASE_PATH ?? "";

// Tema activă: THEME din linia de comandă sau `tema` din content/site.ts.
const numeTema = (process.env.THEME && process.env.THEME in teme ? process.env.THEME : tema) as NumeTema;
// Se importă doar fontul de titluri al temei (lib/fonts/<font>.ts), ca să fie preîncărcat fără octeți în plus.
const font = teme[numeTema].fontTitluri;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  ...(basePath ? { basePath } : {}),
  turbopack: { resolveAlias: { "@/lib/display-font": `./lib/fonts/${font}.ts` } },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_THEME: numeTema,
    NEXT_PUBLIC_SITE_URL: process.env.SITE_URL ?? "",
    // Link către cealaltă variantă de temă (doar pe demo-ul publicat)
    NEXT_PUBLIC_ALT_THEME_URL: process.env.ALT_THEME_URL ?? "",
  },
};

export default nextConfig;
