import { Oswald } from "next/font/google";

/** Font titluri, fontTitluri: "oswald". Ales la build prin aliasul @/lib/display-font (next.config.ts). */
export const displayFont = Oswald({ subsets: ["latin", "latin-ext"], variable: "--font-titluri", display: "swap", weight: ["400", "500", "600"] });
