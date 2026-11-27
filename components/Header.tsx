"use client";
import { useEffect, useRef, useState } from "react";
import { CalendarHeart, Menu, Phone, X } from "lucide-react";
import { firma, nav } from "@/content/site";
import { basePath } from "@/lib/theme";
import { Logo } from "./Logo";

export function Header() {
  const ref = useRef<HTMLElement>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => el.setAttribute("data-scrolled", String(window.scrollY > 40));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <header ref={ref} className="site-header no-print sticky top-0 z-40" data-scrolled="false">
      <div className="bar mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
        <a href={`${basePath}/`} className="shrink-0" aria-label={`${firma.nume} — pagina principală`}>
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[.78rem] font-semibold uppercase tracking-[.18em]">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={basePath + n.href} className="link-u py-1 text-ink/85 hover:text-ink">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a href={`tel:${firma.telefon}`} className="hidden items-center gap-2 text-sm text-muted hover:text-ink xl:flex">
            <Phone aria-hidden="true" className="size-4" strokeWidth={1.5} />
            {firma.telefonAfisat}
          </a>
          <a href={`${basePath}/#programare`} className="btn btn-primary hidden !min-h-11 sm:inline-flex">
            Programează-te
          </a>
          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center lg:hidden"
            aria-label="Deschide meniul"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden="true" className="size-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <dialog
        ref={dlg}
        aria-label="Meniu"
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-ink"
      >
        <div className="flex h-full flex-col px-6 pb-10 pt-5">
          <div className="flex items-center justify-between">
            <Logo />
            <button type="button" className="-mr-2 inline-flex size-11 items-center justify-center" aria-label="Închide meniul" onClick={() => setOpen(false)}>
              <X aria-hidden="true" className="size-6" strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Mobil" className="mt-12 flex-1">
            <ul className="space-y-1">
              {nav.map((n, i) => (
                <li key={n.href} className="border-b border-line">
                  <a href={basePath + n.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-4">
                    <span className="display text-3xl">{n.label}</span>
                    <span className="num text-sm text-muted">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={`${basePath}/#programare`} onClick={() => setOpen(false)} className="btn btn-primary w-full">
            <CalendarHeart aria-hidden="true" className="size-4" strokeWidth={1.5} /> Programează-te
          </a>
        </div>
      </dialog>
    </header>
  );
}
