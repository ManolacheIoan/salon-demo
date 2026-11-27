import { TriangleAlert } from "lucide-react";

export function Legal({ titlu, actualizat, children }: { titlu: string; actualizat: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-28 pt-12 md:px-10 md:pt-20">
      <p className="eyebrow eyebrow-line">Informații legale</p>
      <h1 className="display mt-5 text-[2.75rem] md:text-[4rem]">{titlu}</h1>
      <div className="mt-8 flex gap-3 radius border border-dashed border-accent-ink/50 bg-surface p-5 text-sm" role="note">
        <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-ink" strokeWidth={1.5} />
        <p><strong>Text exemplu — de verificat.</strong> Pagina aparține unui site demonstrativ pentru o firmă fictivă. Înainte de folosire, conținutul trebuie adaptat și verificat de un specialist în protecția datelor.</p>
      </div>
      <p className="mt-6 text-sm text-muted">Ultima actualizare: {actualizat} <span className="ex">[exemplu]</span></p>
      <div className="legal mt-10 space-y-5 leading-relaxed text-ink/90 [&_h2]:display [&_h2]:pt-6 [&_h2]:text-2xl [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">{children}</div>
    </article>
  );
}
