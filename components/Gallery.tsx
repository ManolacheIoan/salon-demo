"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { categorii, galerie, type CategorieId } from "@/content/site";
import { imageMeta, stock } from "@/content/images";
import { Img, imgSrc, imgSrcSet } from "./Img";
import { tema } from "@/lib/theme";

// Categoria temei vine prima (ex. barber), restul în ordinea din content/site.ts.
const ordonata = [...galerie].sort((a, b) => Number(b.cat === tema.categorieImplicita) - Number(a.cat === tema.categorieImplicita));

type Filtru = "toate" | CategorieId;

export function Gallery() {
  const [filtru, setFiltru] = useState<Filtru>("toate");
  const [idx, setIdx] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const items = filtru === "toate" ? ordonata : galerie.filter((g) => g.cat === filtru);
  const curent = idx !== null ? items[idx] : null;

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (idx !== null && !d.open) d.showModal();
    if (idx === null && d.open) d.close();
  }, [idx]);

  const mut = (dir: number) => setIdx((i) => (i === null ? i : (i + dir + items.length) % items.length));

  const filtre: { id: Filtru; nume: string }[] = [{ id: "toate", nume: "Toate" }, ...categorii.map((c) => ({ id: c.id, nume: c.nume }))];

  return (
    <div>
      <div role="group" aria-label="Filtrează galeria" className="-mx-5 flex gap-x-7 overflow-x-auto border-b border-line px-5 md:mx-0 md:gap-x-10 md:px-0">
        {filtre.map((f) => (
          <button key={f.id} type="button" aria-pressed={filtru === f.id} onClick={() => setFiltru(f.id)} className="tab shrink-0">
            {f.nume}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{items.length} fotografii afișate</p>

      <ul className="masonry mt-10">
        {items.map((g, i) => (
          <li key={g.img}>
            <button
              type="button"
              onClick={() => setIdx(i)}
              className="zoom group relative block w-full overflow-hidden radius bg-surface text-left"
              aria-label={`Mărește: ${g.titlu}`}
            >
              <Img k={g.img} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 31vw, 48vw" className="h-auto w-full" />
              <span className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/55 via-black/0 to-black/0 p-4 text-white opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="display text-lg">{g.titlu}</span>
                <Expand aria-hidden="true" className="size-4" strokeWidth={1.5} />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dlg}
        onClose={() => setIdx(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") mut(1); if (e.key === "ArrowLeft") mut(-1); }}
        onClick={(e) => { if (e.target === e.currentTarget) setIdx(null); }}
        aria-label="Galerie foto"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-white"
      >
        {curent && (
          <div
            className="flex h-full flex-col"
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) mut(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className="flex items-center justify-between px-5 py-4 md:px-8">
              <p className="num text-sm tracking-widest text-white/80">{String(idx! + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</p>
              <button type="button" onClick={() => setIdx(null)} className="inline-flex size-11 items-center justify-center rounded-full border border-white/30 hover:bg-white/10" aria-label="Închide galeria">
                <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24" onClick={(e) => { if (e.target === e.currentTarget) setIdx(null); }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={curent.img}
                src={imgSrc(curent.img, 1600)}
                srcSet={imgSrcSet(curent.img)}
                sizes="90vw"
                width={imageMeta[curent.img].w}
                height={imageMeta[curent.img].h}
                alt={stock[curent.img].alt}
                className="photo max-h-full w-auto max-w-full object-contain"
                style={{ animation: "fade .6s ease both" }}
              />
              <button type="button" onClick={() => mut(-1)} className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 hover:bg-white/10 md:inline-flex" aria-label="Fotografia anterioară">
                <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.5} />
              </button>
              <button type="button" onClick={() => mut(1)} className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 hover:bg-white/10 md:inline-flex" aria-label="Fotografia următoare">
                <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-5 text-sm md:px-8">
              <p><span className="display text-lg">{curent.titlu}</span> <span className="text-white/75">· foto ilustrativă: {stock[curent.img].autor} / Unsplash</span></p>
              <div className="flex gap-2 md:hidden">
                <button type="button" onClick={() => mut(-1)} className="inline-flex size-11 items-center justify-center rounded-full border border-white/30" aria-label="Fotografia anterioară"><ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.5} /></button>
                <button type="button" onClick={() => mut(1)} className="inline-flex size-11 items-center justify-center rounded-full border border-white/30" aria-label="Fotografia următoare"><ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.5} /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
