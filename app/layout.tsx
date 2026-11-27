import type { Metadata, Viewport } from "next";
import { Inter, Oswald, Playfair_Display } from "next/font/google";
import "./globals.css";
import { categorii, firma } from "@/content/site";
import { cssVars, numeTema, siteUrl, tema } from "@/lib/theme";
import { og } from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { DemoBanner, MobileBar } from "@/components/Chrome";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin", "latin-ext"], variable: "--font-playfair", display: "swap", style: ["normal", "italic"], preload: false });
const oswald = Oswald({ subsets: ["latin", "latin-ext"], variable: "--font-oswald", display: "swap", weight: ["400", "500", "600"], preload: false });

const descriere = `${firma.numeComplet}, ${firma.oras}: tuns, vopsit, balayage, barber, manichiură și cosmetică. Programare online. Site demonstrativ, firmă fictivă.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl + "/"),
  title: { default: `${firma.numeComplet} · ${firma.oras}`, template: `%s · ${firma.nume}` },
  description: descriere,
  applicationName: firma.nume,
  openGraph: og({ title: `${firma.numeComplet} — ${firma.slogan}`, description: descriere, path: "/" }),
  twitter: { card: "summary_large_image" },
  robots: numeTema === "salon" ? undefined : { index: false, follow: true },
  alternates: { canonical: siteUrl + "/" },
};

export const viewport: Viewport = { themeColor: tema.culori.bg, colorScheme: numeTema === "barber" ? "dark" : "light" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: firma.numeComplet,
  description: "Firmă fictivă — site demonstrativ realizat de Manotek.",
  url: siteUrl + "/",
  image: `${siteUrl}/og-${numeTema}.jpg`,
  telephone: firma.telefon,
  priceRange: "$$",
  address: { "@type": "PostalAddress", streetAddress: "Str. Exemplu nr. 25", addressLocality: firma.oras, postalCode: firma.codPostal, addressCountry: "RO" },
  geo: { "@type": "GeoCoordinates", latitude: firma.harta.lat, longitude: firma.harta.lng },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "20:00" }],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicii",
    itemListElement: categorii.map((c) => ({
      "@type": "OfferCatalog",
      name: c.nume,
      itemListElement: c.servicii.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.nume }, price: s.pret, priceCurrency: "RON" })),
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const font = tema.fontTitluri === "oswald" ? "var(--font-oswald)" : "var(--font-playfair)";
  return (
    <html
      lang="ro"
      data-theme={numeTema}
      className={`${inter.variable} ${playfair.variable} ${oswald.variable}`}
      style={{ ...Object.fromEntries(cssVars().split(";").map((d) => d.split(":"))), "--font-titluri": font } as React.CSSProperties}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans antialiased">
        <a href="#continut" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-btn focus:px-4 focus:py-2 focus:text-btn-ink">
          Sari la conținut
        </a>
        <DemoBanner />
        <Header />
        <main id="continut">{children}</main>
        <Footer />
        <MobileBar />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </body>
    </html>
  );
}

// Reveal la scroll fără framework: marchează .reveal cu .in când intră în ecran.
const revealScript = `(()=>{const els=document.querySelectorAll('.reveal');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});els.forEach(e=>io.observe(e))})()`;
