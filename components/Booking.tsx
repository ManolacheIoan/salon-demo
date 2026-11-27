"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarCheck, Check, ExternalLink, MessageCircle, Pencil, Send } from "lucide-react";
import { categorii, echipa, firma, type CategorieId } from "@/content/site";
import { durataText, pretText, serviciuId } from "@/lib/format";
import { SELECT_EVENT } from "./ServicesTabs";
import { tema } from "@/lib/theme";

type Date_ = { serviciu: string; specialist: string; data: string; ora: string; nume: string; telefon: string; mesaj: string; acord: boolean };
type Erori = Partial<Record<keyof Date_, string>>;

const PASI = ["Serviciul", "Specialistul", "Data și ora", "Datele tale"];
const ZILE = ["duminică", "luni", "marți", "miercuri", "joi", "vineri", "sâmbătă"];

const toate = categorii.flatMap((c) => c.servicii.map((s) => ({ ...s, id: serviciuId(c.id, s), cat: c.id, catNume: c.nume })));

function ore() {
  const [h0, m0] = firma.oraStart.split(":").map(Number);
  const [h1, m1] = firma.oraSfarsit.split(":").map(Number);
  const out: string[] = [];
  for (let t = h0 * 60 + m0; t <= h1 * 60 + m1; t += 30) out.push(`${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`);
  return out;
}
const ORE = ore();

const azi = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const dataLunga = (iso: string) => {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return `${ZILE[dt.getDay()]}, ${dt.toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" })}`;
};
const telOk = (t: string) => /^(\+?40|0)7\d{8}$/.test(t.replace(/[\s.-]/g, ""));

const formspreeActiv = !/X{4}/.test(firma.formspree);

export function Booking() {
  const uid = useId();
  const [pas, setPas] = useState(0);
  const [cat, setCat] = useState<CategorieId>(tema.categorieImplicita);
  const [d, setD] = useState<Date_>({ serviciu: "", specialist: "oricine", data: "", ora: "", nume: "", telefon: "", mesaj: "", acord: false });
  const [err, setErr] = useState<Erori>({});
  const [status, setStatus] = useState<"idle" | "trimite" | "ok" | "demo" | "eroare">("idle");
  const titlu = useRef<HTMLHeadingElement>(null);
  const primaRandare = useRef(true);

  useEffect(() => {
    const on = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const s = toate.find((x) => x.id === id);
      if (!s) return;
      setCat(s.cat);
      setD((p) => ({ ...p, serviciu: id, specialist: "oricine" }));
      setErr({});
      setStatus("idle");
      setPas(1);
    };
    window.addEventListener(SELECT_EVENT, on);
    return () => window.removeEventListener(SELECT_EVENT, on);
  }, []);

  useEffect(() => {
    if (primaRandare.current) { primaRandare.current = false; return; }
    titlu.current?.focus({ preventScroll: true });
  }, [pas, status]);

  const serviciu = toate.find((s) => s.id === d.serviciu);
  const specialisti = useMemo(() => echipa.filter((m) => serviciu && m.categorii.includes(serviciu.cat)), [serviciu]);
  const set = <K extends keyof Date_>(k: K, v: Date_[K]) => { setD((p) => ({ ...p, [k]: v })); setErr((e) => ({ ...e, [k]: undefined })); };

  function valideaza(p: number): Erori {
    const e: Erori = {};
    if (p === 0 && !serviciu) e.serviciu = "Alege un serviciu ca să continuăm.";
    if (p === 2) {
      if (!d.data) e.data = "Alege o zi.";
      else {
        const [y, m, z] = d.data.split("-").map(Number);
        const zi = new Date(y, m - 1, z).getDay();
        if (d.data < azi()) e.data = "Data a trecut deja. Alege o zi de azi încolo.";
        else if (!firma.zileLucratoare.includes(zi)) e.data = "Duminica e închis. Alege o zi de luni până sâmbătă.";
      }
      if (!d.ora) e.ora = "Alege o oră.";
      else if (d.data === azi()) {
        const acum = new Date();
        const [h, mm] = d.ora.split(":").map(Number);
        if (h * 60 + mm <= acum.getHours() * 60 + acum.getMinutes()) e.ora = "Ora a trecut. Alege o oră mai târzie.";
      }
    }
    if (p === 3) {
      if (d.nume.trim().length < 2) e.nume = "Scrie-ne numele tău.";
      if (!telOk(d.telefon)) e.telefon = "Scrie un număr de mobil valid, de ex. 0722 123 456.";
      if (!d.acord) e.acord = "Avem nevoie de acordul tău ca să te putem contacta.";
    }
    return e;
  }

  function inainte() {
    const e = valideaza(pas);
    setErr(e);
    const prima = Object.keys(e)[0];
    if (prima) {
      document.getElementById(`${uid}-${prima}`)?.focus();
      return;
    }
    setPas((p) => p + 1);
  }

  const specialistNume = d.specialist === "oricine" ? "Oricine e disponibil" : `${d.specialist} [exemplu]`;
  const mesajText = [
    `Bună ziua! Aș dori o programare la ${firma.nume}:`,
    `• Serviciu: ${serviciu?.nume} (${serviciu?.catNume})`,
    `• Specialist: ${specialistNume}`,
    `• Data preferată: ${dataLunga(d.data)}, ora ${d.ora}`,
    `• Nume: ${d.nume}`,
    `• Telefon: ${d.telefon}`,
    d.mesaj ? `• Mențiuni: ${d.mesaj}` : "",
  ].filter(Boolean).join("\n");
  const waUrl = `https://wa.me/${firma.whatsapp}?text=${encodeURIComponent(mesajText)}`;

  async function trimite() {
    if (!formspreeActiv) { setStatus("demo"); return; }
    setStatus("trimite");
    try {
      const r = await fetch(firma.formspree, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ serviciu: serviciu?.nume, categorie: serviciu?.catNume, specialist: specialistNume, data: d.data, ora: d.ora, nume: d.nume, telefon: d.telefon, mentiuni: d.mesaj, _subject: `Programare: ${serviciu?.nume}` }),
      });
      setStatus(r.ok ? "ok" : "eroare");
    } catch {
      setStatus("eroare");
    }
  }

  function reset() {
    setD({ serviciu: "", specialist: "oricine", data: "", ora: "", nume: "", telefon: "", mesaj: "", acord: false });
    setStatus("idle");
    setPas(0);
  }

  const errProps = (k: keyof Date_) => ({
    id: `${uid}-${k}`,
    "aria-invalid": err[k] ? true : undefined,
    "aria-describedby": err[k] ? `${uid}-${k}-err` : undefined,
  });
  const eroare = (k: keyof Date_) => err[k] ? <p id={`${uid}-${k}-err`} className="err mt-2 text-sm">{err[k]}</p> : null;

  /* ── Confirmare ── */
  if (status === "ok" || status === "demo") {
    return (
      <div className="radius border border-line bg-surface p-7 md:p-12" role="status">
        <CalendarCheck aria-hidden="true" className="size-10 text-accent-ink" strokeWidth={1} />
        <h3 ref={titlu} tabIndex={-1} className="display mt-6 text-3xl outline-none md:text-4xl">Mulțumim, {d.nume.split(" ")[0]}!</h3>
        {status === "ok" ? (
          <p className="mt-4 max-w-lg text-muted">Am primit cererea. Te sunăm în cel mult o zi lucrătoare ca să confirmăm ora.</p>
        ) : (
          <p className="mt-4 max-w-lg text-muted">
            <strong className="text-ink">Mod demonstrativ:</strong> formularul nu e conectat încă la Formspree, așa că cererea nu a plecat nicăieri. Pe site-ul real, salonul o primește pe e-mail. Poți testa și varianta pe WhatsApp.
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={waUrl} target="_blank" rel="noopener" className="btn btn-ghost"><MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.5} />Trimite și pe WhatsApp</a>
          <button type="button" onClick={reset} className="btn btn-ghost">Programare nouă</button>
        </div>
      </div>
    );
  }

  return (
    <div className="radius border border-line bg-surface">
      {/* Pași */}
      <ol className="grid grid-cols-4 border-b border-line" aria-label="Pașii programării">
        {PASI.map((p, i) => (
          <li key={p} className={`relative px-3 py-4 md:px-6 md:py-5 ${i ? "border-l border-line" : ""}`} aria-current={i === pas ? "step" : undefined}>
            <span className={`num block text-2xl transition-colors duration-500 md:text-4xl ${i <= pas || pas === 4 ? "text-ink" : "text-muted/60"}`}>{i < pas || pas === 4 ? <Check aria-hidden="true" className="size-6 md:size-8" strokeWidth={1.25} /> : `0${i + 1}`}</span>
            <span className={`mt-1 block text-[.62rem] font-semibold uppercase tracking-[.14em] md:text-[.7rem] ${i === pas ? "text-ink" : "text-muted"}`}>{p}</span>
            <span className={`absolute inset-x-0 -bottom-px h-px origin-left bg-ink transition-transform duration-700 ${i === pas ? "scale-x-100" : "scale-x-0"}`} aria-hidden="true" />
          </li>
        ))}
      </ol>

      <form className="p-5 md:p-10" noValidate onSubmit={(e) => { e.preventDefault(); if (pas < 4) inainte(); else trimite(); }}>
        {pas === 0 && (
          <fieldset>
            <legend><h3 ref={titlu} tabIndex={-1} className="display text-2xl outline-none md:text-3xl">Ce serviciu dorești?</h3></legend>
            <div role="group" aria-label="Categorie" className="mt-6 flex flex-wrap gap-x-7 border-b border-line">
              {categorii.map((c) => (
                <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)} className="tab">{c.nume}</button>
              ))}
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {toate.filter((s) => s.cat === cat).map((s, i) => (
                <label key={s.id} className="choice flex items-start justify-between gap-4 rounded-xl p-4">
                  <span className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="serviciu"
                      value={s.id}
                      checked={d.serviciu === s.id}
                      onChange={() => set("serviciu", s.id)}
                      className="mt-1 size-4 accent-[var(--accent-ink)]"
                      {...(i === 0 ? errProps("serviciu") : {})}
                    />
                    <span>
                      <span className="block font-medium">{s.nume}</span>
                      <span className="block text-sm text-muted">{durataText(s.durata)}</span>
                    </span>
                  </span>
                  <span className="shrink-0 text-right text-sm"><span className="num block">{pretText(s)}</span><span className="ex">[exemplu]</span></span>
                </label>
              ))}
            </div>
            {eroare("serviciu")}
          </fieldset>
        )}

        {pas === 1 && (
          <fieldset>
            <legend><h3 ref={titlu} tabIndex={-1} className="display text-2xl outline-none md:text-3xl">Ai un specialist preferat?</h3></legend>
            <p className="mt-2 text-sm text-muted">Opțional. Dacă nu, te programăm la primul liber.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[{ nume: "oricine", rol: "Primul specialist disponibil", specializari: "" }, ...specialisti].map((m) => (
                <label key={m.nume} className="choice flex items-start gap-3 rounded-xl p-4">
                  <input type="radio" name="specialist" value={m.nume} checked={d.specialist === m.nume} onChange={() => set("specialist", m.nume)} className="mt-1 size-4 accent-[var(--accent-ink)]" />
                  <span>
                    <span className="block font-medium">{m.nume === "oricine" ? "Oricine e disponibil" : <>{m.nume} <span className="ex">[exemplu]</span></>}</span>
                    <span className="block text-sm text-muted">{m.rol}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {pas === 2 && (
          <div>
            <h3 ref={titlu} tabIndex={-1} className="display text-2xl outline-none md:text-3xl">Când ți-ar plăcea să vii?</h3>
            <p className="mt-2 text-sm text-muted">Data și ora sunt preferințe. Confirmăm noi disponibilitatea.</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-data`} className="mb-2 block text-sm font-medium">Data preferată</label>
                <input type="date" min={azi()} value={d.data} onChange={(e) => set("data", e.target.value)} className="field" required {...errProps("data")} />
                {d.data && !err.data && <p className="mt-2 text-sm text-muted">{dataLunga(d.data)}</p>}
                {eroare("data")}
              </div>
              <div>
                <label htmlFor={`${uid}-ora`} className="mb-2 block text-sm font-medium">Ora preferată</label>
                <select value={d.ora} onChange={(e) => set("ora", e.target.value)} className="field" required {...errProps("ora")}>
                  <option value="">Alege ora</option>
                  {ORE.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                {eroare("ora")}
              </div>
            </div>
            <p className="mt-5 text-sm text-muted">Program: luni–sâmbătă, 09:00–20:00 <span className="ex">[exemplu]</span></p>
          </div>
        )}

        {pas === 3 && (
          <div>
            <h3 ref={titlu} tabIndex={-1} className="display text-2xl outline-none md:text-3xl">Cum te putem contacta?</h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-nume`} className="mb-2 block text-sm font-medium">Nume și prenume</label>
                <input type="text" autoComplete="name" value={d.nume} onChange={(e) => set("nume", e.target.value)} className="field" required {...errProps("nume")} />
                {eroare("nume")}
              </div>
              <div>
                <label htmlFor={`${uid}-telefon`} className="mb-2 block text-sm font-medium">Telefon mobil</label>
                <input type="tel" inputMode="tel" autoComplete="tel" placeholder="07XX XXX XXX" value={d.telefon} onChange={(e) => set("telefon", e.target.value)} className="field" required {...errProps("telefon")} />
                {eroare("telefon")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-mesaj`} className="mb-2 block text-sm font-medium">Mențiuni <span className="font-normal text-muted">(opțional)</span></label>
                <textarea id={`${uid}-mesaj`} rows={3} value={d.mesaj} onChange={(e) => set("mesaj", e.target.value)} className="field" placeholder="De ex.: lungimea părului, alergii, o poză de inspirație pe care ți-o trimitem pe WhatsApp" />
              </div>
              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 text-sm">
                  <input type="checkbox" checked={d.acord} onChange={(e) => set("acord", e.target.checked)} className="mt-0.5 size-4 accent-[var(--accent-ink)]" {...errProps("acord")} />
                  <span>Sunt de acord să fiu contactat(ă) pentru confirmarea programării. Detalii în <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/confidentialitate/`} className="underline underline-offset-4">politica de confidențialitate</a>.</span>
                </label>
                {eroare("acord")}
              </div>
            </div>
          </div>
        )}

        {pas === 4 && serviciu && (
          <div>
            <h3 ref={titlu} tabIndex={-1} className="display text-2xl outline-none md:text-3xl">Verifică programarea</h3>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {[
                { t: "Serviciu", v: <>{serviciu.nume} · {durataText(serviciu.durata)} · {pretText(serviciu)} <span className="ex">[exemplu]</span></>, p: 0 },
                { t: "Specialist", v: d.specialist === "oricine" ? "Oricine e disponibil" : <>{d.specialist} <span className="ex">[exemplu]</span></>, p: 1 },
                { t: "Data și ora", v: `${dataLunga(d.data)}, ora ${d.ora}`, p: 2 },
                { t: "Contact", v: `${d.nume} · ${d.telefon}`, p: 3 },
                ...(d.mesaj ? [{ t: "Mențiuni", v: d.mesaj, p: 3 }] : []),
              ].map((r) => (
                <div key={r.t} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                  <dt className="w-32 shrink-0 text-xs font-semibold uppercase tracking-[.16em] text-muted">{r.t}</dt>
                  <dd className="flex-1">{r.v}</dd>
                  <dd>
                    <button type="button" onClick={() => setPas(r.p)} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-accent-ink hover:text-ink">
                      <Pencil aria-hidden="true" className="size-3.5" strokeWidth={1.5} />Modifică <span className="sr-only">{r.t}</span>
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
            {status === "eroare" && <p className="err mt-4 text-sm" role="alert">Nu am putut trimite cererea. Încearcă din nou sau trimite-ne pe WhatsApp.</p>}
          </div>
        )}

        {/* Navigare */}
        <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          {pas > 0 ? (
            <button type="button" onClick={() => setPas((p) => p - 1)} className="btn btn-ghost"><ArrowLeft aria-hidden="true" className="size-4" strokeWidth={1.5} />Înapoi</button>
          ) : <span />}
          {pas < 4 ? (
            <button type="submit" className="btn btn-primary">{pas === 3 ? "Vezi rezumatul" : "Continuă"}<ArrowRight aria-hidden="true" className="arrow size-4" strokeWidth={1.5} /></button>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={waUrl} target="_blank" rel="noopener" className="btn btn-ghost"><MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.5} />Trimite pe WhatsApp</a>
              <button type="submit" disabled={status === "trimite"} className="btn btn-primary disabled:opacity-60">
                <Send aria-hidden="true" className="size-4" strokeWidth={1.5} />{status === "trimite" ? "Se trimite…" : "Trimite cererea"}
              </button>
            </div>
          )}
        </div>
      </form>

      {firma.aplicatieProgramari.url && (
        <div className="flex flex-col gap-3 border-t border-line px-5 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p>Folosești deja o aplicație de programări?</p>
          <a href={firma.aplicatieProgramari.url} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink link-u">
            {firma.aplicatieProgramari.eticheta}<ExternalLink aria-hidden="true" className="size-3.5" strokeWidth={1.5} /> <span className="ex">[link exemplu]</span>
          </a>
        </div>
      )}
    </div>
  );
}
