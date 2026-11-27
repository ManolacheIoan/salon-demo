import { stock } from "@/content/images";
import { pageMeta } from "@/lib/seo";
import { Legal } from "@/components/Legal";

export const metadata = { ...pageMeta("Credite foto", "Sursele fotografiilor ilustrative folosite pe site-ul demonstrativ.", "/credite/"), robots: { index: false } };

export default function Page() {
  return (
    <Legal titlu="Credite foto" actualizat="noiembrie 2026">
      <p>Toate fotografiile sunt ilustrative, de pe Unsplash, sub licența Unsplash (uz comercial permis). Persoanele din imagini nu sunt angajați ai salonului.</p>
      <ul>
        {Object.entries(stock).map(([k, s]) => (
          <li key={k}>
            {s.alt} — <a className="underline underline-offset-4" href={s.sursa} rel="noopener" target="_blank">foto</a> de{" "}
            <a className="underline underline-offset-4" href={s.profil} rel="noopener" target="_blank">{s.autor}</a>
          </li>
        ))}
      </ul>
    </Legal>
  );
}
