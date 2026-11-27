import type { Metadata } from "next";
import { firma } from "@/content/site";
import { numeTema, siteUrl } from "./theme";

/** Open Graph complet pe fiecare pagină (Next înlocuiește tot obiectul, nu îl combină). */
export function og({ title, description, path }: { title: string; description: string; path: string }): Metadata["openGraph"] {
  return {
    type: "website",
    locale: "ro_RO",
    siteName: firma.numeComplet,
    title,
    description,
    url: siteUrl + path,
    images: [{ url: `${siteUrl}/og-${numeTema}.jpg`, width: 1200, height: 630, alt: `${firma.numeComplet} — site demonstrativ` }],
  };
}

export function pageMeta(title: string, description: string, path: string): Metadata {
  return { title, description, alternates: { canonical: siteUrl + path }, openGraph: og({ title: `${title} · ${firma.nume}`, description, path }) };
}
