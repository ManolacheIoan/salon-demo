import { firma } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { Legal } from "@/components/Legal";

export const metadata = pageMeta("Politica de confidențialitate", `Cum prelucrează ${firma.nume} datele trimise prin formularul de programare. Text exemplu, de verificat.`, "/confidentialitate/");

export default function Page() {
  return (
    <Legal titlu="Politica de confidențialitate" actualizat="noiembrie 2026">
      <p>Această politică explică ce date colectează {firma.numeComplet} („noi”) prin site și cum le folosim. Operatorul datelor este {firma.numeComplet}, {firma.adresa}.</p>
      <h2>Ce date colectăm</h2>
      <ul>
        <li>Numele și numărul de telefon, introduse în formularul de programare.</li>
        <li>Serviciul, specialistul și intervalul preferat, plus mențiunile opționale.</li>
      </ul>
      <h2>De ce le folosim</h2>
      <p>Doar ca să confirmăm programarea și să te contactăm în legătură cu ea. Temeiul legal este demersul făcut la cererea ta înainte de prestarea unui serviciu (art. 6 alin. (1) lit. b din GDPR).</p>
      <h2>Cui le transmitem</h2>
      <p>Formularul este trimis prin Formspree (furnizor de formulare online). Dacă alegi varianta pe WhatsApp, mesajul ajunge prin aplicația WhatsApp. Nu vindem și nu închiriem datele.</p>
      <h2>Cât timp le păstrăm</h2>
      <p>Cel mult 12 luni de la ultima programare, apoi le ștergem.</p>
      <h2>Drepturile tale</h2>
      <p>Ai dreptul de acces, rectificare, ștergere, restricționare, portabilitate și opoziție. Ne poți scrie la {firma.email}. Poți depune plângere la ANSPDCP (dataprotection.ro).</p>
    </Legal>
  );
}
