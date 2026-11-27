import { firma, tema as temaSetata, teme, type NumeTema } from "@/content/site";

const dinEnv = process.env.NEXT_PUBLIC_THEME as NumeTema | "";

/** Tema activă: din THEME la build, altfel din content/site.ts. */
export const numeTema: NumeTema = dinEnv && dinEnv in teme ? dinEnv : temaSetata;
export const tema = teme[numeTema];
export const alta: NumeTema = numeTema === "salon" ? "barber" : "salon";
export const altaTemaUrl = process.env.NEXT_PUBLIC_ALT_THEME_URL ?? "";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || firma.url).replace(/\/$/, "");

/** Variabilele CSS ale temei (injectate în <html>). */
export function cssVars(): string {
  const c = tema.culori;
  return Object.entries(c)
    .map(([k, v]) => `--${k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}:${v}`)
    .join(";");
}
