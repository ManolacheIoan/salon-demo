import { categorii, firma, pachete } from "@/content/site";
import { durataText, lei, pretText } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { basePath } from "@/lib/theme";
import { LogoMark } from "@/components/Logo";
import { PrintButton } from "@/components/PrintButton";

export const metadata = pageMeta(
  "Listă de prețuri",
  `Prețuri orientative la ${firma.numeComplet}, ${firma.oras}: păr, barber, unghii, cosmetică și pachete. Site demonstrativ, prețuri exemplu.`,
  "/preturi/",
);

export default function Preturi() {
  return (
    <div className="print-sheet mx-auto max-w-4xl px-5 pb-28 pt-12 md:px-10 md:pt-20">
      <header className="text-center">
        <LogoMark className="mx-auto size-14 text-accent-ink" />
        <p className="eyebrow mt-6">{firma.numeComplet}</p>
        <h1 className="display mt-4 text-[3rem] md:text-[4.5rem]">Lista de <em>prețuri</em></h1>
        <p className="mx-auto mt-5 max-w-lg text-muted">
          Toate prețurile sunt orientative <span className="ex">[exemplu]</span> și se confirmă după consultație, în funcție de lungimea și starea părului.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <PrintButton />
          <a href={`${basePath}/#programare`} className="btn btn-ghost no-print">Programează-te</a>
        </div>
      </header>

      <div className="mt-20 space-y-20">
        {categorii.map((c, ci) => (
          <section key={c.id} aria-labelledby={`p-${c.id}`}>
            <div className="flex items-center gap-5">
              <span className="num text-sm text-accent-ink">0{ci + 1}</span>
              <h2 id={`p-${c.id}`} className="display text-4xl md:text-5xl">{c.nume}</h2>
              <span className="hairline flex-1" aria-hidden="true" />
            </div>
            <ul className="mt-8">
              {c.servicii.map((s) => (
                <li key={s.nume} className="py-4">
                  <div className="flex items-baseline gap-4">
                    <h3 className="text-lg font-medium md:text-xl">{s.nume}</h3>
                    <span className="leader" aria-hidden="true" />
                    <p className="num shrink-0 text-lg md:text-xl">{pretText(s)}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted">{durataText(s.durata)}{s.descriere ? ` · ${s.descriere}` : ""}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section aria-labelledby="p-pachete">
          <div className="flex items-center gap-5">
            <span className="num text-sm text-accent-ink">05</span>
            <h2 id="p-pachete" className="display text-4xl md:text-5xl">Pachete</h2>
            <span className="hairline flex-1" aria-hidden="true" />
          </div>
          <ul className="mt-8">
            {pachete.map((p) => (
              <li key={p.nume} className="py-4">
                <div className="flex items-baseline gap-4">
                  <h3 className="text-lg font-medium md:text-xl">{p.nume}</h3>
                  <span className="leader" aria-hidden="true" />
                  <p className="num shrink-0 text-lg md:text-xl">{p.deLa ? "de la " : ""}{lei(p.pret)}</p>
                </div>
                <p className="mt-1 text-sm text-muted">{p.include.join(" · ")}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="mt-20 border-t border-line pt-8 text-center text-sm text-muted">
        <p>{firma.adresa} · {firma.telefonAfisat} · L–S 09:00–20:00 <span className="ex">[exemplu]</span></p>
        <p className="mt-2">Firmă fictivă — listă demonstrativă realizată de Manotek.</p>
      </footer>
    </div>
  );
}
