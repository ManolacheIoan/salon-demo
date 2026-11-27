import { firma } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { Legal } from "@/components/Legal";

export const metadata = pageMeta("Politica de cookies", `Ce cookie-uri folosește site-ul ${firma.nume}. Text exemplu, de verificat.`, "/cookies/");

export default function Page() {
  return (
    <Legal titlu="Politica de cookies" actualizat="noiembrie 2026">
      <p>Site-ul nu folosește cookie-uri de analiză sau de marketing și nu te urmărește între site-uri.</p>
      <h2>Conținut de la terți</h2>
      <ul>
        <li><strong>Google Maps</strong>: harta din secțiunea Contact se încarcă doar dacă apeși „Încarcă harta Google”. Abia atunci Google poate seta cookie-uri proprii.</li>
        <li><strong>Linkuri externe</strong> (Instagram, Facebook, Google, WhatsApp, Booksy): când le deschizi, se aplică politicile acelor servicii.</li>
      </ul>
      <h2>Cum controlezi cookie-urile</h2>
      <p>Le poți șterge sau bloca din setările browserului. Site-ul funcționează normal și fără ele.</p>
    </Legal>
  );
}
