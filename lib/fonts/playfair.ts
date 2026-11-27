import { Playfair_Display } from "next/font/google";

/** Font titluri, fontTitluri: "playfair". Ales la build prin aliasul @/lib/display-font (next.config.ts). */
export const displayFont = Playfair_Display({ subsets: ["latin", "latin-ext"], variable: "--font-titluri", display: "swap", style: ["normal", "italic"] });
