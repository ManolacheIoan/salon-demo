import { CalendarHeart, Phone, Shuffle } from "lucide-react";
import { firma, teme } from "@/content/site";
import { alta, altaTemaUrl, basePath } from "@/lib/theme";

/** Banda „site demonstrativ”, vizibilă pe toate paginile. */
export function DemoBanner() {
  return (
    <div className="relative z-50 bg-deep text-deep-ink on-deep">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-5 gap-y-1 px-5 py-2 text-center text-[.74rem] tracking-wide">
        <p>
          <strong className="font-semibold">Site demonstrativ realizat de Manotek</strong> — firmă fictivă. Datele, prețurile și numele sunt exemple.
        </p>
        {altaTemaUrl && (
          <a href={altaTemaUrl} className="no-print inline-flex items-center gap-1.5 font-semibold underline decoration-deep-accent underline-offset-4 hover:decoration-2">
            <Shuffle aria-hidden="true" className="size-3.5" strokeWidth={1.75} /> Vezi tema „{teme[alta].eticheta}”
          </a>
        )}
      </div>
    </div>
  );
}

/** Bara fixă de jos, doar pe mobil. */
export function MobileBar() {
  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-bg/95 md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <a href={`tel:${firma.telefon}`} className="flex h-[4.5rem] items-center justify-center gap-2 text-[.8rem] font-semibold uppercase tracking-[.14em]">
        <Phone aria-hidden="true" className="size-4" strokeWidth={1.5} /> Sună
      </a>
      <a href={`${basePath}/#programare`} className="flex h-[4.5rem] items-center justify-center gap-2 bg-btn text-[.8rem] font-semibold uppercase tracking-[.14em] text-btn-ink">
        <CalendarHeart aria-hidden="true" className="size-4" strokeWidth={1.5} /> Programează-te
      </a>
    </div>
  );
}
