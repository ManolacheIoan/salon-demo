import type { Serviciu } from "@/content/site";

export const lei = (n: number) => `${n.toLocaleString("ro-RO")} lei`;
export const pretText = (s: { pret: number; deLa?: boolean }) => `${s.deLa ? "de la " : ""}${lei(s.pret)}`;
export function durataText(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}
export const serviciuId = (cat: string, s: Serviciu) =>
  `${cat}-${s.nume.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
