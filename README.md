# Studio Lumen — Hair & Beauty (site demonstrativ)

Site demo realizat de **Manotek** pentru un salon de înfrumusețare și frizerie **fictiv** din Galați. Numele, adresa, telefonul, prețurile, echipa și nota Google sunt exemple, marcate pe site cu „[exemplu]”.

**Live:** https://manolacheioan.github.io/salon-demo/ (tema „salon”) · https://manolacheioan.github.io/salon-demo/barber/ (tema „barber”)

## Stack

Next.js 16 (App Router, `output: "export"`) · TypeScript · Tailwind CSS 4 · lucide-react · next/font (Playfair Display / Oswald + Inter). Animații CSS + IntersectionObserver, cu `prefers-reduced-motion` respectat. Publicat pe GitHub Pages prin GitHub Actions.

## Unde editezi

Tot conținutul e în **`content/site.ts`**: firma, programul, serviciile cu durată și preț, echipa, pachetele, galeria, linkurile (Formspree, WhatsApp, Booksy/Fresha, Instagram, Google).

### Schimbarea temei

```ts
// content/site.ts
export const tema: NumeTema = "salon"; // sau "barber"
```

Fiecare temă (`teme.salon`, `teme.barber`) are culorile, fontul pentru titluri, layout-ul hero-ului, pozele și categoria afișată implicit. Pentru un client nou, copiezi o temă și îi schimbi culorile.

Fără să editezi fișierul: `THEME=barber npm run dev` sau `THEME=barber npm run build`.

### Formularul de programare

- `firma.formspree`: endpoint-ul Formspree. Cât timp conține `XXXX`, formularul rulează în mod demo (nu trimite nimic și spune asta clar).
- `firma.whatsapp`: numărul pentru mesajul precompletat (format `40712345678`).
- `firma.aplicatieProgramari`: link opțional Booksy/Fresha. Cu `url: ""`, butonul dispare.

## Comenzi

```bash
npm run dev          # dezvoltare
npm run build        # export static în out/ (o temă)
npm run build:demo   # demo-ul publicat: tema principală la / + cealaltă la /barber/
npm run lint && npm run typecheck
npm run images -- <folder-cu-jpg>   # optimizează poze noi în WebP 640/1024/1600
npm run credits      # regenerează CREDITS.md din content/images.ts
npm run og           # regenerează imaginile Open Graph și apple-icon
```

## Poze

Doar Unsplash (licență liberă, uz comercial), surse în [CREDITS.md](CREDITS.md). Echipa folosește siluete line-art, nu poze cu oameni reali.
