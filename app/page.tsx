import { ArrowRight, ArrowUpRight, Camera, Check, Clock, Mail, MapPin, Phone, Star, ThumbsUp } from "lucide-react";
import { echipa, firma, pachete, pasiProgramare } from "@/content/site";
import { stock } from "@/content/images";
import { basePath, tema } from "@/lib/theme";
import { lei } from "@/lib/format";
import { Img } from "@/components/Img";
import { Silhouette } from "@/components/Silhouette";
import { ServicesTabs } from "@/components/ServicesTabs";
import { Gallery } from "@/components/Gallery";
import { Booking } from "@/components/Booking";
import { MapEmbed } from "@/components/MapEmbed";

const wrap = "mx-auto max-w-[1440px] px-5 md:px-10";

function Head({ eyebrow, title, intro, id, className = "" }: { eyebrow: string; title: React.ReactNode; intro?: string; id: string; className?: string }) {
  return (
    <div className={`reveal max-w-3xl ${className}`}>
      <p className="eyebrow eyebrow-line">{eyebrow}</p>
      <h2 id={id} className="display mt-5 text-[2.5rem] md:text-[3.75rem] lg:text-[4.25rem]">{title}</h2>
      {intro && <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {tema.hero.layout === "split" ? <HeroSplit /> : <HeroFull />}
      <Despre />
      <Servicii />
      <Galerie />
      <Echipa />
      <Programare />
      <Oferte />
      <Recenzii />
      <Instagram />
      <Contact />
    </>
  );
}

/* ── 1. Hero ── */
function HeroCtas({ onPhoto = false }: { onPhoto?: boolean }) {
  return (
    <div className={`mt-10 flex flex-col gap-3 sm:flex-row ${onPhoto ? "on-photo" : ""}`}>
      <a href="#programare" className="btn btn-primary">Programează-te<ArrowRight aria-hidden="true" className="arrow size-4" strokeWidth={1.5} /></a>
      <a href={`${basePath}/preturi/`} className="btn btn-ghost">Vezi prețurile</a>
    </div>
  );
}

function HeroSplit() {
  return (
    <section aria-labelledby="hero-titlu" className="relative overflow-hidden">
      <div className={`${wrap} grid items-center gap-12 pb-20 pt-8 md:pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-28`}>
        <div className="lg:col-span-6 lg:pr-8">
          <p className="eyebrow eyebrow-line hero-in">{tema.hero.supratitlu}</p>
          <h1 id="hero-titlu" className="display hero-in mt-7 text-[3.1rem] sm:text-[4.2rem] lg:text-[5.2rem] xl:text-[6.2rem]" style={{ "--d": "80ms" } as React.CSSProperties}>
            {firma.nume} <span className="block text-[.58em] leading-[1.1] text-muted">— <em>locul unde arăți</em> cel mai bine</span>
          </h1>
          <p className="hero-in mt-8 max-w-md text-[1.08rem] leading-relaxed text-muted" style={{ "--d": "160ms" } as React.CSSProperties}>
            Păr, barber, unghii și cosmetică, sub același acoperiș. Te ascultăm, îți spunem sincer ce ți se potrivește și lucrăm fără grabă.
          </p>
          <HeroCtas />
          <dl className="mt-14 grid max-w-md grid-cols-2 gap-6 border-t border-line pt-6 text-sm">
            <div><dt className="eyebrow text-[.62rem]">Program</dt><dd className="mt-2">L–S, 09–20 <span className="ex">[exemplu]</span></dd></div>
            <div><dt className="eyebrow text-[.62rem]">Unde</dt><dd className="mt-2">Centru, {firma.oras} <span className="ex">[exemplu]</span></dd></div>
          </dl>
        </div>
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto w-[88%] max-w-[560px] lg:ml-auto lg:mr-0">
            <div className="arch aspect-[4/5] overflow-hidden bg-surface">
              <Img k={tema.hero.imagine} priority sizes="(min-width: 1024px) 40vw, 88vw" className="hero-img h-full w-full object-cover" />
            </div>
            <div aria-hidden="true" className="absolute -right-4 -top-4 hidden size-28 rounded-full border border-accent/60 md:block" />
            {tema.hero.imagine2 && (
              <div className="absolute -bottom-10 -left-[10%] w-[44%] overflow-hidden border-[6px] border-bg bg-surface shadow-[0_30px_60px_-30px_rgb(0_0_0/.45)] radius">
                <Img k={tema.hero.imagine2} sizes="(min-width: 1024px) 18vw, 40vw" className="aspect-square h-full w-full object-cover" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroFull() {
  return (
    <section aria-labelledby="hero-titlu" className="relative -mt-[5.25rem] flex min-h-[min(100svh,980px)] items-end overflow-hidden bg-[#0b0b0b] text-white md:-mt-24">
      <Img k={tema.hero.imagine} priority sizes="100vw" className="hero-img absolute inset-0 h-full w-full object-cover opacity-80" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/55 to-[#0b0b0b]/40" />
      <div className={`${wrap} relative w-full pb-16 pt-40 md:pb-24`}>
        <p className="eyebrow eyebrow-line hero-in !text-[#e3b98c]">{tema.hero.supratitlu}</p>
        <h1 id="hero-titlu" className="display hero-in mt-6 max-w-5xl text-[3.4rem] sm:text-[5rem] lg:text-[7.5rem]" style={{ "--d": "80ms" } as React.CSSProperties}>
          {firma.nume}
          <span className="mt-3 block text-[.4em] font-normal leading-[1.1] tracking-[.04em] text-white/85">locul unde arăți cel mai bine</span>
        </h1>
        <div className="mt-2 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <p className="hero-in mt-6 max-w-md text-[1.05rem] leading-relaxed text-white/85" style={{ "--d": "160ms" } as React.CSSProperties}>
              Tunsori precise, barbă aranjată ca la carte și servicii complete de înfrumusețare. Fără grabă, fără compromisuri.
            </p>
            <HeroCtas onPhoto />
          </div>
          <dl className="grid grid-cols-2 gap-8 border-t border-white/25 pt-5 text-sm lg:min-w-[22rem]">
            <div><dt className="text-[.62rem] font-semibold uppercase tracking-[.24em] text-white/70">Program</dt><dd className="mt-2">L–S, 09–20 <span className="ex !border-white/50 !text-white/90">[exemplu]</span></dd></div>
            <div><dt className="text-[.62rem] font-semibold uppercase tracking-[.24em] text-white/70">Unde</dt><dd className="mt-2">Centru, {firma.oras} <span className="ex !border-white/50 !text-white/90">[exemplu]</span></dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ── Despre + pași ── */
function Despre() {
  return (
    <section aria-labelledby="despre-titlu" className="border-t border-line bg-surface py-24 md:py-32">
      <div className={`${wrap} grid gap-14 lg:grid-cols-12 lg:gap-20`}>
        <div className="reveal lg:col-span-5">
          <div className="zoom radius aspect-[4/5] overflow-hidden">
            <Img k={tema.despre} sizes="(min-width: 1024px) 36vw, 100vw" className="h-full w-full object-cover" />
          </div>
          <p className="mt-3 text-xs text-muted">Foto ilustrativă · {stock[tema.despre].autor} / Unsplash</p>
        </div>
        <div className="lg:col-span-7 lg:pt-10">
          <Head
            id="despre-titlu"
            eyebrow="Studioul"
            title={<>Un singur loc pentru <em>tot ce ține de imagine</em></>}
            intro="Ne place să lucrăm curat și să explicăm ce facem. Îți spunem cât durează, cât costă și cum îți întreții rezultatul acasă. Fără surprize la final."
          />
          <ol className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {pasiProgramare.map((p, i) => (
              <li key={p.titlu} className="reveal border-t border-line pt-6" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                <span className="num block text-6xl text-accent-ink/90 md:text-7xl" aria-hidden="true">0{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold">{p.titlu}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ── 2. Servicii ── */
function Servicii() {
  return (
    <section id="servicii" aria-labelledby="servicii-titlu" className="py-24 md:py-32">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Head id="servicii-titlu" eyebrow="Servicii" title={<>Ce facem, <em>și cât durează</em></>} intro="Alege categoria. Prețurile sunt orientative și se confirmă după o scurtă consultație." />
          <a href={`${basePath}/preturi/`} className="reveal btn btn-ghost shrink-0">Lista completă de prețuri<ArrowRight aria-hidden="true" className="arrow size-4" strokeWidth={1.5} /></a>
        </div>
        <div className="reveal mt-14">
          <ServicesTabs initial={tema.categorieImplicita} />
        </div>
      </div>
    </section>
  );
}

/* ── 4. Galerie ── */
function Galerie() {
  return (
    <section id="galerie" aria-labelledby="galerie-titlu" className="border-t border-line bg-surface py-24 md:py-32">
      <div className={wrap}>
        <Head id="galerie-titlu" eyebrow="Portofoliu" title={<>Detalii care <em>se văd</em></>} intro="Fotografii ilustrative, cu licență liberă. Pe site-ul real, aici intră lucrările voastre." />
        <div className="reveal mt-14"><Gallery /></div>
      </div>
    </section>
  );
}

/* ── 5. Echipa ── */
function Echipa() {
  return (
    <section id="echipa" aria-labelledby="echipa-titlu" className="py-24 md:py-32">
      <div className={wrap}>
        <Head id="echipa-titlu" eyebrow="Echipa" title={<>Oamenii din <em>spatele scaunului</em></>} intro="Fiecare are specializarea lui. Poți alege pe cine preferi când te programezi." />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {echipa.map((m, i) => (
            <li key={m.nume} className="reveal card radius overflow-hidden" style={{ "--d": `${i * 100}ms` } as React.CSSProperties}>
              <div
                className="grain relative aspect-[4/5] overflow-hidden text-accent-ink/70"
                style={{ background: `linear-gradient(${160 + i * 25}deg, var(--surface2), var(--surface) 60%, var(--bg))` }}
              >
                <div className="absolute inset-x-8 bottom-0 top-10"><Silhouette variant={i} /></div>
                <span className="ex absolute left-4 top-4 bg-bg/70">[exemplu]</span>
              </div>
              <div className="p-6">
                <h3 className="display text-2xl">{m.nume} <span className="ex">[exemplu]</span></h3>
                <p className="eyebrow mt-2 text-[.66rem]">{m.rol}</p>
                <p className="mt-3 text-sm text-muted">{m.specializari}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 6. Programare ── */
function Programare() {
  return (
    <section id="programare" aria-labelledby="programare-titlu" className="border-t border-line bg-surface py-24 md:py-32">
      <div className={`${wrap} grid gap-14 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Head id="programare-titlu" eyebrow="Programare online" title={<><span className="whitespace-nowrap">Rezervă-ți</span> <em>locul</em></>} intro="Patru pași scurți. Îți confirmăm ora la telefon sau pe WhatsApp, de obicei în aceeași zi." />
          <ul className="reveal mt-10 space-y-4 text-sm">
            <li className="flex gap-3"><Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-ink" strokeWidth={1.5} />Durează sub un minut</li>
            <li className="flex gap-3"><Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-ink" strokeWidth={1.5} />Preferi la telefon? <a href={`tel:${firma.telefon}`} className="link-u font-semibold">{firma.telefonAfisat}</a></li>
          </ul>
        </div>
        <div className="reveal lg:col-span-8"><Booking /></div>
      </div>
    </section>
  );
}

/* ── 7. Oferte ── */
function Oferte() {
  return (
    <section id="oferte" aria-labelledby="oferte-titlu" className="py-24 md:py-32">
      <div className={wrap}>
        <Head id="oferte-titlu" eyebrow="Pachete" title={<>Pentru ocazii <em>și pentru obișnuință</em></>} />
        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {pachete.map((p, i) => (
            <li
              key={p.nume}
              className={`reveal radius flex flex-col p-8 md:p-10 ${p.recomandat ? "on-deep bg-deep text-deep-ink" : "card"}`}
              style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
            >
              <p className="eyebrow">{p.nota}</p>
              <h3 className="display mt-5 text-4xl">{p.nume}</h3>
              <p className="mt-6 flex items-baseline gap-2">
                {p.deLa && <span className={`text-sm ${p.recomandat ? "text-deep-muted" : "text-muted"}`}>de la</span>}
                <span className="num text-5xl">{lei(p.pret)}</span>
              </p>
              <p className="mt-2"><span className="ex">[exemplu]</span></p>
              <ul className={`mt-8 flex-1 space-y-3 border-t pt-6 text-sm ${p.recomandat ? "border-deep-muted/30" : "border-line"}`}>
                {p.include.map((x) => (
                  <li key={x} className="flex gap-3"><Check aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${p.recomandat ? "text-deep-accent" : "text-accent-ink"}`} strokeWidth={1.5} />{x}</li>
                ))}
              </ul>
              <a href="#programare" className={`btn mt-10 ${p.recomandat ? "bg-deep-ink text-deep hover:opacity-90" : "btn-ghost"}`}>
                Cere pachetul <span className="sr-only">{p.nume}</span><ArrowRight aria-hidden="true" className="arrow size-4" strokeWidth={1.5} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 8. Recenzii ── */
function Recenzii() {
  return (
    <section aria-labelledby="recenzii-titlu" className="on-deep bg-deep py-24 text-deep-ink md:py-32">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
        <div className="reveal">
          <p className="eyebrow eyebrow-line">Recenzii</p>
          <h2 id="recenzii-titlu" className="display mt-5 text-[2.5rem] md:text-[3.75rem]">Ce spun <em>clienții</em></h2>
          <p className="mt-5 max-w-md leading-relaxed text-deep-muted">
            Nu inventăm păreri. Pe site-ul real, aici apare nota de pe Google, cu link direct către recenziile verificate.
          </p>
        </div>
        <div className="reveal radius border border-deep-muted/30 p-8 md:p-12">
          <div className="flex items-end gap-5">
            <p className="num text-7xl md:text-8xl">{firma.recenzii.nota}</p>
            <div className="pb-3">
              <p className="flex gap-1 text-deep-accent" role="img" aria-label="5 stele din 5 (exemplu)">
                {Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden="true" className="size-5 fill-current" strokeWidth={1} />)}
              </p>
              <p className="mt-2 text-sm text-deep-muted">pe Google · {firma.recenzii.numar} recenzii</p>
            </div>
          </div>
          <p className="mt-4"><span className="ex">[exemplu]</span></p>
          <a href={firma.recenzii.url} target="_blank" rel="noopener" className="btn mt-10 bg-deep-ink text-deep hover:opacity-90">
            Vezi recenziile pe Google<ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── 9. Instagram ── */
function Instagram() {
  return (
    <section aria-labelledby="ig-titlu" className="py-24 md:py-32">
      <div className={wrap}>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Head id="ig-titlu" eyebrow={firma.instagram.handle} title={<>Pe <em>Instagram</em></>} intro="Lucrări noi, transformări și locuri libere de ultim moment." />
          <a href={firma.instagram.url} target="_blank" rel="noopener" className="reveal btn btn-ghost shrink-0"><Camera aria-hidden="true" className="size-4" strokeWidth={1.5} />Urmărește-ne pe Instagram</a>
        </div>
        <ul className="reveal mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-6">
          {tema.instagram.map((k) => (
            <li key={k}>
              <a href={firma.instagram.url} target="_blank" rel="noopener" className="zoom group relative block aspect-square overflow-hidden radius bg-surface">
                <Img k={k} sizes="(min-width: 1024px) 16vw, (min-width: 768px) 31vw, 48vw" className="h-full w-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-white opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Camera aria-hidden="true" className="size-6" strokeWidth={1.25} />
                </span>
                <span className="sr-only">Postare Instagram (exemplu): {stock[k].alt}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── 10. Contact ── */
function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-titlu" className="border-t border-line bg-surface">
      <div className="grid lg:grid-cols-2">
        <div className="px-5 py-24 md:px-10 md:py-32 lg:pl-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))] lg:pr-16">
          <Head id="contact-titlu" eyebrow="Contact" title={<>Te așteptăm <em>în studio</em></>} />
          <ul className="reveal mt-12 space-y-6">
            <li className="flex gap-4"><MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent-ink" strokeWidth={1.25} /><div><p className="eyebrow text-[.62rem]">Adresă</p><p className="mt-1 text-lg">{firma.adresa} <span className="ex">[exemplu]</span></p></div></li>
            <li className="flex gap-4"><Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent-ink" strokeWidth={1.25} /><div><p className="eyebrow text-[.62rem]">Telefon</p><a href={`tel:${firma.telefon}`} className="link-u mt-1 inline-block text-lg">{firma.telefonAfisat}</a></div></li>
            <li className="flex gap-4"><Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent-ink" strokeWidth={1.25} /><div><p className="eyebrow text-[.62rem]">E-mail</p><a href={`mailto:${firma.email}`} className="link-u mt-1 inline-block text-lg">{firma.email}</a></div></li>
          </ul>
          <div className="reveal mt-12 border-t border-line pt-8">
            <h3 className="eyebrow">Program <span className="ex ml-2">[exemplu]</span></h3>
            <dl className="mt-5 max-w-sm space-y-3">
              {firma.program.map((p) => (
                <div key={p.zile} className="flex items-baseline gap-4">
                  <dt>{p.zile}</dt><span className="leader" aria-hidden="true" /><dd className="num">{p.ore}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="reveal mt-10 flex flex-wrap gap-3">
            <a href={firma.instagram.url} target="_blank" rel="noopener" className="btn btn-ghost"><Camera aria-hidden="true" className="size-4" strokeWidth={1.5} />Instagram</a>
            <a href={firma.facebook.url} target="_blank" rel="noopener" className="btn btn-ghost"><ThumbsUp aria-hidden="true" className="size-4" strokeWidth={1.5} />Facebook</a>
          </div>
        </div>
        <div className="min-h-[24rem] border-t border-line lg:border-l lg:border-t-0"><MapEmbed /></div>
      </div>
    </section>
  );
}

