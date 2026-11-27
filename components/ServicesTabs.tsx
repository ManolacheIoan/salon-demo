"use client";
import { useRef, useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { categorii, type CategorieId } from "@/content/site";
import { durataText, pretText, serviciuId } from "@/lib/format";
import { Img } from "./Img";

export const SELECT_EVENT = "lumen:serviciu";

export function alegeServiciu(id: string) {
  window.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: id }));
  document.getElementById("programare")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

export function ServicesTabs({ initial }: { initial: CategorieId }) {
  const [activ, setActiv] = useState<CategorieId>(initial);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cat = categorii.find((c) => c.id === activ)!;

  function onKey(e: React.KeyboardEvent, i: number) {
    const n = categorii.length;
    const next = e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    setActiv(categorii[next].id);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Categorii de servicii" className="flex gap-7 overflow-x-auto border-b border-line md:gap-12">
        {categorii.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => { tabs.current[i] = el; }}
            role="tab"
            id={`tab-${c.id}`}
            aria-selected={activ === c.id}
            aria-controls={`panel-${c.id}`}
            tabIndex={activ === c.id ? 0 : -1}
            onClick={() => setActiv(c.id)}
            onKeyDown={(e) => onKey(e, i)}
            className="tab shrink-0"
          >
            <span className="num mr-2 text-accent-ink">0{i + 1}</span>
            {c.nume}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${cat.id}`} aria-labelledby={`tab-${cat.id}`} tabIndex={0} className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-16 lg:pt-14">
        <div className="lg:col-span-5">
          <div key={cat.id} className="zoom arch relative aspect-[4/5] overflow-hidden bg-surface">
            <Img k={cat.imagine} sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full object-cover" />
          </div>
          <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-muted">{cat.intro}</p>
        </div>

        <ul className="lg:col-span-7">
          {cat.servicii.map((s) => (
            <li key={s.nume} className="group border-b border-line py-5 first:pt-0 md:py-6">
              <div className="flex items-baseline gap-4">
                <h3 className="display min-w-0 text-[1.3rem] md:text-[1.6rem]">{s.nume}</h3>
                <span className="leader" aria-hidden="true" />
                <p className="shrink-0 text-right">
                  <span className="num text-lg md:text-xl">{pretText(s)}</span>
                  <span className="ex ml-1.5 hidden sm:inline-block">[exemplu]</span>
                </p>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-muted">
                <p className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5"><Clock aria-hidden="true" className="size-3.5" strokeWidth={1.5} />{durataText(s.durata)}</span>
                  <span className="ex sm:hidden">[exemplu]</span>
                  {s.descriere && <span className="hidden sm:inline">{s.descriere}</span>}
                </p>
                <button
                  type="button"
                  onClick={() => alegeServiciu(serviciuId(cat.id, s))}
                  className="inline-flex min-h-11 items-center gap-2 text-[.72rem] font-semibold uppercase tracking-[.16em] text-accent-ink transition-colors hover:text-ink"
                >
                  Programează <span className="sr-only">{s.nume}</span>
                  <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
