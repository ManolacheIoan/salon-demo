import { Camera, Clock, MapPin, Phone, ThumbsUp } from "lucide-react";
import { firma, nav } from "@/content/site";
import { basePath } from "@/lib/theme";
import { Logo } from "./Logo";

export function Footer() {
  const an = new Date().getFullYear();
  return (
    <footer className="no-print border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 md:grid-cols-2 md:px-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-20">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Păr, barber, unghii și cosmetică într-un singur loc, în {firma.oras}. Programări online sau la telefon.
          </p>
          <a href={`${basePath}/#programare`} className="btn btn-primary mt-8">Programează-te</a>
        </div>
        <div>
          <h2 className="eyebrow">Navigare</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.href}><a href={basePath + n.href} className="link-u">{n.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow">Contact</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-ink" strokeWidth={1.5} /><span>{firma.adresa} <span className="ex">[exemplu]</span></span></li>
            <li className="flex gap-3"><Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-ink" strokeWidth={1.5} /><a href={`tel:${firma.telefon}`} className="link-u">{firma.telefonAfisat}</a></li>
            <li className="flex gap-3"><Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-ink" strokeWidth={1.5} /><span>L–S 09:00–20:00 <span className="ex">[exemplu]</span></span></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow">Urmărește-ne</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li><a href={firma.instagram.url} className="link-u inline-flex items-center gap-3" rel="noopener" target="_blank"><Camera aria-hidden="true" className="size-4 text-accent-ink" strokeWidth={1.5} />Instagram {firma.instagram.handle}</a></li>
            <li><a href={firma.facebook.url} className="link-u inline-flex items-center gap-3" rel="noopener" target="_blank"><ThumbsUp aria-hidden="true" className="size-4 text-accent-ink" strokeWidth={1.5} />Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between md:px-10">
          <p>© {an} {firma.numeComplet}. Firmă fictivă — site demonstrativ realizat de Manotek.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><a href={`${basePath}/confidentialitate/`} className="link-u">Confidențialitate</a></li>
            <li><a href={`${basePath}/cookies/`} className="link-u">Cookies</a></li>
            <li><a href={`${basePath}/credite/`} className="link-u">Credite foto</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
